import re

emojis = ['📚', '🔔', '🚪', '📖', '👤', '📋', '🛎️', '🟢', '🔍', '🗄️', '✅', '📤', '➕', '💾', '↺', '📦', '📅', '⏳', '❌', '🗑', '🗑️', '⚠️', '↩', '🔍', '📋']

def remove_emojis(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for emoji in emojis:
        content = content.replace(emoji, '')
        
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

remove_emojis('index.html')
remove_emojis('app.js')
print("Emojis removed")
