// AI Chat Widget
document.addEventListener('DOMContentLoaded', function() {
    // Create chat widget HTML
    const chatWidget = document.createElement('div');
    chatWidget.innerHTML = `
        <div id="ai-chat-widget" class="fixed bottom-6 right-6 z-50">
            <!-- Chat Button -->
            <button id="chat-toggle" class="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg id="chat-icon" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                </svg>
                <svg id="close-icon" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>

            <!-- Chat Window -->
            <div id="chat-window" class="hidden absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div class="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
                    <h3 class="font-bold">Fenix AI Assistant</h3>
                    <p class="text-sm opacity-90">How can I help you today?</p>
                </div>
                <div id="chat-messages" class="h-80 overflow-y-auto p-4 space-y-3">
                    <div class="flex items-start gap-2">
                        <div class="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">AI</div>
                        <div class="bg-gray-100 rounded-lg p-3 max-w-xs">
                            <p class="text-sm">Hello! I'm your Fenix AI assistant. I can help you with:</p>
                            <ul class="text-sm mt-1 list-disc list-inside">
                                <li>Product recommendations</li>
                                <li>Size guides</li>
                                <li>Order information</li>
                                <li>Styling tips</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="p-4 border-t">
                    <div class="flex gap-2">
                        <input type="text" id="chat-input" placeholder="Type your message..." class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                        <button id="send-btn" class="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        chatWindow.classList.toggle('hidden');
        chatIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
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
                addMessage('Sorry, I encountered an error. Please try again.', 'ai');
            }
        } catch (error) {
            console.error('AI API error:', error);
            document.getElementById('typing-indicator').remove();
            addMessage('Sorry, I encountered an error. Please try again.', 'ai');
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
        messageDiv.className = 'flex items-start gap-2 ' + (sender === 'user' ? 'flex-row-reverse' : '');
        
        const avatar = sender === 'user' 
            ? '<div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 text-sm font-bold">You</div>'
            : '<div class="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">AI</div>';
        
        const bubbleClass = sender === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-100';
        
        messageDiv.innerHTML = `
            ${avatar}
            <div class="${bubbleClass} rounded-lg p-3 max-w-xs">
                <p class="text-sm">${text}</p>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
