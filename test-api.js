// Test Perplexity API
const PERPLEXITY_CONFIG = {
    url: 'https://api.perplexity.ai/chat/completions',
    headers: {
        'Authorization': 'Bearer YOUR_PERPLEXITY_API_KEY_HERE',
        'Content-Type': 'application/json'
    }
};

async function testPerplexityAPI() {
    try {
        console.log('Testing Perplexity API...');
        
        // Try the correct model name
        const modelsToTry = ['pplx-7b-online'];

        for (const model of modelsToTry) {
            console.log(`\nTrying model: ${model}`);
            
            const response = await fetch(PERPLEXITY_CONFIG.url, {
                method: 'POST',
                headers: PERPLEXITY_CONFIG.headers,
                body: JSON.stringify({
                    model: model,
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a helpful AI assistant.'
                        },
                        {
                            role: 'user',
                            content: 'Hello'
                        }
                    ],
                    max_tokens: 50,
                    temperature: 0.7,
                    stream: false
                })
            });

            console.log(`Response status: ${response.status}`);

            if (!response.ok) {
                const errorText = await response.text();
                console.log(`❌ ${model} failed: ${response.status} - ${errorText}`);
                continue;
            }

            const data = await response.json();
            console.log(`✅ ${model} SUCCESS!`);
            console.log('Response:', JSON.stringify(data, null, 2));
            
            if (data.choices && data.choices[0] && data.choices[0].message) {
                console.log('AI Response:', data.choices[0].message.content);
                return model; // Return the working model name
            }
        }

        console.log('❌ No working models found');
        return false;

    } catch (error) {
        console.error('❌ Network Error:', error.message);
        return false;
    }
}

// Run the test
testPerplexityAPI();
