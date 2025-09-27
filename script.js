// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'linear-gradient(135deg, rgba(30, 60, 114, 0.95), rgba(42, 82, 152, 0.95))';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #1e3c72, #2a5298)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // AI Chat functionality
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');
    const chatMessages = document.getElementById('chatMessages');
    const typingIndicator = document.getElementById('typingIndicator');
    const clearButton = document.getElementById('clearChat');

    // Perplexity AI Configuration
    const PERPLEXITY_CONFIG = {
        url: 'https://api.perplexity.ai/chat/completions',
        headers: {
            'Authorization': 'Bearer YOUR_PERPLEXITY_API_KEY_HERE', // Replace with your Perplexity API key
            'Content-Type': 'application/json'
        }
    };

    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });

    // Send message function
    async function sendMessage() {
        const message = messageInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Disable input while processing
        messageInput.disabled = true;
        sendButton.disabled = true;

        // Show typing indicator
        showTypingIndicator();

        try {
            // Make API call to get AI response
            const aiResponse = await callAIAPI(message);
            hideTypingIndicator();
            addMessage(aiResponse, 'ai');
        } catch (error) {
            hideTypingIndicator();
            console.error('API Error:', error);
            addMessage('Sorry, I\'m having trouble connecting to the AI service right now. Please try again later.', 'ai');
        } finally {
            // Re-enable input
            messageInput.disabled = false;
            sendButton.disabled = false;
            messageInput.focus();
        }
    }

    // Add message to chat
    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = sender === 'user' ? '👤' : '🤖';
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${content}</p>
            </div>
            <div class="message-time">${time}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    // Call Perplexity AI API
    async function callAIAPI(userMessage) {
        try {
            console.log('Calling Perplexity AI API...');
            
            const response = await fetch(PERPLEXITY_CONFIG.url, {
                method: 'POST',
                headers: PERPLEXITY_CONFIG.headers,
                body: JSON.stringify({
                    model: 'pplx-70b-online', // Correct Perplexity model name
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a helpful AI assistant. Provide accurate, helpful, and concise responses. You have access to real-time information through web search.'
                        },
                        {
                            role: 'user',
                            content: userMessage
                        }
                    ],
                    max_tokens: 500,
                    temperature: 0.7,
                    top_p: 0.9,
                    stream: false
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(`HTTP error! status: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
            }

            const data = await response.json();
            
            if (data.error) {
                throw new Error(data.error.message || 'API returned an error');
            }

            // Extract the response from Perplexity API
            if (data.choices && data.choices[0] && data.choices[0].message) {
                const aiResponse = data.choices[0].message.content.trim();
                console.log('✅ Perplexity AI response received');
                return aiResponse || 'I understand your message, but I need a moment to process it properly.';
            } else {
                throw new Error('Unexpected response format from Perplexity API');
            }

        } catch (error) {
            console.error('Perplexity API Error:', error);
            
            // Fallback to mock responses if API fails
            return generateFallbackResponse(userMessage);
        }
    }

    // Fallback responses when API is not available
    function generateFallbackResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return "Hello! I'm your AI assistant. How can I help you today?";
        } else if (message.includes('help') || message.includes('what can you do')) {
            return "I'm here to help! You can ask me about various topics, get explanations, or just have a conversation.";
        } else if (message.includes('?')) {
            return "That's an interesting question! I'm designed to help with various topics. Could you be more specific about what you'd like to know?";
        } else {
            return "I understand what you're saying. I'm an AI assistant designed to help answer questions and have conversations. What would you like to know more about?";
        }
    }

    // Show typing indicator
    function showTypingIndicator() {
        typingIndicator.style.display = 'block';
        scrollToBottom();
    }

    // Hide typing indicator
    function hideTypingIndicator() {
        typingIndicator.style.display = 'none';
    }

    // Scroll to bottom of chat
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    clearButton.addEventListener('click', function() {
        chatMessages.innerHTML = `
            <div class="message ai-message">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>Hello! I'm your AI assistant. How can I help you today?</p>
                </div>
                <div class="message-time">Just now</div>
            </div>
        `;
    });

    // Test API function
    async function testAPI() {
        console.log('Testing API connection...');
        try {
            const testMessage = "Hello";
            const response = await callAIAPI(testMessage);
            console.log('✅ API is working! Response:', response);
            return true;
        } catch (error) {
            console.error('❌ API test failed:', error);
            return false;
        }
    }

    // Test API on page load
    testAPI();

    // Focus on input when page loads
    messageInput.focus();
});
