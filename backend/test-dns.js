const dns = require('dns').promises;

async function testDns() {
    const srvRecord = '_mongodb._tcp.mern.ceg4zme.mongodb.net';
    console.log(`🔍 Attempting to resolve SRV record: ${srvRecord}`);
    
    try {
        const addresses = await dns.resolveSrv(srvRecord);
        console.log('✅ Success! Found nodes:');
        console.log(addresses);
    } catch (err) {
        console.error('❌ DNS Resolution Failed:');
        console.error(err);
        
        console.log('\n--- Troubleshooting ---');
        console.log('1. Trying to resolve the base domain...');
        try {
            const ip = await dns.resolve4('mern.ceg4zme.mongodb.net');
            console.log('Base domain resolved to IP:', ip);
        } catch (e) {
            console.log('Base domain also failed to resolve.');
        }
    }
}

testDns();
