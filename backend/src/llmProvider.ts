export interface ProviderConfig {
    providerId: 'openai' | 'claude' | 'gemini' | 'grok' | 'ollama' | 'lmstudio';
    apiKey?: string;
    baseUrl?: string;
    model: string;
}

const systemPrompt = `You are a strict QA Test Case generator.
Given the Jira requirements, generate functional, non-functional, and API test cases.
You MUST output the test cases in a structured Jira format. Do not include idle chatter.

Format Example:
**Test Case ID**: TC-FUNC-01
**Title**: [Short descriptive title]
**Type**: Functional | Non-Functional | API
**Pre-conditions**:
1. ...
**Steps**:
1. ...
**Expected Result**: ...
`;

export async function generateTestCases(requirements: string, config: ProviderConfig): Promise<string> {
    const { providerId, apiKey, baseUrl, model } = config;
    
    const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: requirements }
    ];

    if (providerId === 'ollama' || providerId === 'lmstudio') {
        const url = providerId === 'ollama' ? `${baseUrl}/api/chat` : `${baseUrl}/chat/completions`;
        
        const payload = providerId === 'ollama' 
            ? { model, messages, stream: false }
            : { model, messages, temperature: 0.2 };

        const headers: any = { 'Content-Type': 'application/json' };
        if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;
        if (providerId === 'ollama') {
            headers['User-Agent'] = 'ollama/0.19.0'; // Incorporate required client version
        }

        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            let errorMsg = response.statusText;
            try {
                const errData = await response.json();
                errorMsg = errData.error || errData.message || errorMsg;
            } catch (e) {}
            throw new Error(`Provider Error: ${errorMsg}`);
        }
        
        const data = await response.json();
        
        if (providerId === 'ollama') {
            return data.message?.content || '';
        } else {
            return data.choices?.[0]?.message?.content || '';
        }
    }
    
    // Fallback logic for basic OpenAI compliant cloud endpoints (OpenAI, Grok, etc.)
    if (providerId === 'openai' || providerId === 'grok') {
        const url = providerId === 'openai' ? 'https://api.openai.com/v1/chat/completions' : 'https://api.x.ai/v1/chat/completions';
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model,
                messages,
                temperature: 0.2
            })
        });

        if (!response.ok) throw new Error(`Provider Error: ${response.statusText}`);
        const data = await response.json();
        return data.choices?.[0]?.message?.content || '';
    }

    return "Cloud Providers endpoints (Claude, Gemini) are pending explicit SDK integration. Please use OpenAI/Grok/Local for now.";
}
