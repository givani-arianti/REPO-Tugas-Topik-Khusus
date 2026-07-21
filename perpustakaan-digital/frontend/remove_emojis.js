const fs = require('fs');

const emojis = ['📚', '🔔', '🚪', '📖', '👤', '📋', '🛎️', '🟢', '🔍', '🗄️', '✅', '📤', '➕', '💾', '↺', '📦', '📅', '⏳', '❌', '🗑', '🗑️', '⚠️', '↩', '🔍', '📋'];

function removeEmojis(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8');
    emojis.forEach(emoji => {
        const regex = new RegExp(emoji + '\\s*', 'g');
        content = content.replace(regex, '');
    });
    fs.writeFileSync(filePath, content);
}

removeEmojis('index.html');
removeEmojis('app.js');
console.log('Emojis removed');
