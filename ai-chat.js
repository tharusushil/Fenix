// AI Chat Widget
document.addEventListener('DOMContentLoaded', function() {
    // Create chat widget HTML
    const chatWidget = document.createElement('div');
    chatWidget.innerHTML = `
        <div id="ai-chat-widget" style="position: fixed; bottom: 24px; right: 24px; z-index: 9999;">
            <!-- Chat Button -->
            <button id="chat-toggle" style="width: 56px; height: 56px; background: linear-gradient(to right, #9333ea, #2563eb); border-radius: 50%; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; color: white; border: none; cursor: pointer; transition: transform 0.2s;">
                <svg id="chat-icon" class="w-6 h-6" style="width: 24px; height: 24px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                </svg>
                <svg id="close-icon" class="w-6 h-6 hidden" style="width: 24px; height: 24px; display: none;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>

            <!-- Chat Window -->
            <div id="chat-window" style="display: none; position: absolute; bottom: 80px; right: 0; width: 320px; background: white; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); overflow: hidden;">
                <div style="background: linear-gradient(to right, #9333ea, #2563eb); padding: 16px; color: white;">
                    <h3 style="font-weight: bold; margin: 0;">Fenix AI Assistant</h3>
                    <p style="font-size: 14px; opacity: 0.9; margin: 4px 0 0 0;">How can I help you today?</p>
                </div>
                <div id="chat-messages" style="height: 320px; overflow-y: auto; padding: 16px;">
                    <div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 12px;">
                        <div style="width: 32px; height: 32px; background: linear-gradient(to right, #9333ea, #2563eb); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: bold;">AI</div>
                        <div style="background: #f3f4f6; border-radius: 8px; padding: 12px; max-width: 256px;">
                            <p style="font-size: 14px; margin: 0;">Hello! I'm your Fenix AI assistant. I can help you with:</p>
                            <ul style="font-size: 14px; margin: 4px 0 0 16px; padding: 0;">
                                <li>Product recommendations</li>
                                <li>Size guides</li>
                                <li>Order information</li>
                                <li>Styling tips</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div style="padding: 16px; border-top: 1px solid #e5e7eb;">
                    <div style="display: flex; gap: 8px;">
                        <input type="text" id="chat-input" placeholder="Type your message..." style="flex: 1; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; outline: none;">
                        <button id="send-btn" style="background: linear-gradient(to right, #9333ea, #2563eb); color: white; padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer;">
                            <svg style="width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(chatWidget);

    // Chat functionality
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatIcon = document.getElementById('chat-icon');
    const closeIcon = document.getElementById('close-icon');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle chat window
    chatToggle.addEventListener('click', () => {
        if (chatWindow.style.display === 'none') {
            chatWindow.style.display = 'block';
            chatIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        } else {
            chatWindow.style.display = 'none';
            chatIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
    });

    // Send message
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';

        // Show typing indicator
        const typingDiv = document.createElement('div');
        typingDiv.className = 'flex items-start gap-2';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">AI</div>
            <div class="bg-gray-100 rounded-lg p-3">
                <div class="flex space-x-1">
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Get AI response from OpenAI API
        try {
            const response = await fetch('/.netlify/functions/ai-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    conversationHistory: getConversationHistory(),
                }),
            });

            const data = await response.json();

            // Remove typing indicator
            document.getElementById('typing-indicator').remove();

            if (data.response) {
                addMessage(data.response, 'ai');
            } else {
                // Fallback to simple responses
                const fallbackResponse = getSimpleResponse(message);
                addMessage(fallbackResponse, 'ai');
            }
        } catch (error) {
            console.error('AI API error:', error);
            document.getElementById('typing-indicator').remove();
            // Fallback to simple responses
            const fallbackResponse = getSimpleResponse(message);
            addMessage(fallbackResponse, 'ai');
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Get conversation history for context
    function getConversationHistory() {
        const messages = chatMessages.querySelectorAll('.flex.items-start.gap-2');
        const history = [];
        
        messages.forEach(msg => {
            const text = msg.querySelector('p')?.textContent;
            const isUser = msg.classList.contains('flex-row-reverse');
            if (text) {
                history.push({
                    role: isUser ? 'user' : 'assistant',
                    content: text
                });
            }
        });
        
        return history;
    }

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.style.display = 'flex';
        messageDiv.style.alignItems = 'flex-start';
        messageDiv.style.gap = '8px';
        messageDiv.style.marginBottom = '12px';
        
        if (sender === 'user') {
            messageDiv.style.flexDirection = 'row-reverse';
        }
        
        const avatar = sender === 'user' 
            ? '<div style="width: 32px; height: 32px; background: #d1d5db; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #374151; font-size: 12px; font-weight: bold;">You</div>'
            : '<div style="width: 32px; height: 32px; background: linear-gradient(to right, #9333ea, #2563eb); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: bold;">AI</div>';
        
        const bubbleStyle = sender === 'user' 
            ? 'background: #9333ea; color: white;' 
            : 'background: #f3f4f6; color: #1f2937;';
        
        messageDiv.innerHTML = `
            ${avatar}
            <div style="${bubbleStyle} border-radius: 8px; padding: 12px; max-width: 256px;">
                <p style="font-size: 14px; margin: 0;">${text}</p>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Simple fallback responses when API is not available
    function getSimpleResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
            return "Our prices range from $50 to $500 depending on the collection. Would you like me to show you specific items?";
        }
        if (lowerMessage.includes('size') || lowerMessage.includes('fit')) {
            return "We offer sizes XS to XXL. I recommend checking our size guide for accurate measurements. What size are you looking for?";
        }
        if (lowerMessage.includes('delivery') || lowerMessage.includes('shipping')) {
            return "We offer free shipping on orders over $100. Standard delivery takes 3-5 business days.";
        }
        if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
            return "We accept returns within 30 days of purchase. Items must be unworn with original tags.";
        }
        if (lowerMessage.includes('style') || lowerMessage.includes('outfit')) {
            return "I'd love to help with styling! What occasion are you dressing for? I can suggest looks from our collections.";
        }
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! Welcome to Fenix. How can I assist you today?";
        }
        
        return "I'm here to help! You can ask me about our products, sizes, shipping, returns, or styling advice.";
    }
});
