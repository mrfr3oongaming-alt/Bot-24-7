const bedrock = require('bedrock-protocol');

function createBedrockBot() {
    console.log('🔄 جاري تشغيل البوت والاتصال بسيرفر LemonCraft...');

    const client = bedrock.createClient({
        host: 'LemonCraft2.aternos.me',
        port: 11011,
        username: 'LemonGuard_24h',
        offline: true // لتجاوز حماية حسابات إكس بوكس (مكرك) ومناسب لأترنوس
    });

    client.on('join', () => {
        console.log('✔ دخل البوت السيرفر بنجاح وهو يعمل الآن لحمايته من الإغلاق!');
        
        // إرسال حزم حركة وهمية (القفز) كل 15 ثانية لمنع الطرد بسبب الخمول AFK
        setInterval(() => {
            if (client.status === 'playing') {
                client.write('player_auth_input', {
                    pitch: 0, yaw: 0,
                    position: { x: 0, y: 0, z: 0 },
                    move_vector: { x: 0, z: 0 },
                    head_yaw: 0,
                    input_data: { jump_down: true, jumping: true },
                    input_mode: 'mouse', play_mode: 'normal', tick: 0n
                });
            }
        }, 15000);
    });

    // إعادة الاتصال التلقائي فوراً في حال انطفأ السيرفر أو طُرد البوت
    client.on('close', () => {
        console.log('❌ تم قطع الاتصال. إعادة المحاولة التلقائية بعد 30 ثانية...');
        setTimeout(() => createBedrockBot(), 30000);
    });

    client.on('error', (err) => {
        console.log('🚨 تنبيه (خطأ مؤقت في الاتصال):', err.message);
    });
}

// تشغيل البوت
createBedrockBot();
