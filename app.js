const StellarHDWallet = require('stellar-hd-wallet').default;
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Enter your 12-word phrase: ', (input) => {
    const mnemonic = input.trim()
    const words = mnemonic.split(/\s+/)
    if (words.length !== 12) { console.error('Error: Please enter exactly 12 words.'); rl.close(); process.exit(1) }
    try {
        if (!StellarHDWallet.validateMnemonic(mnemonic)) {
            throw new Error('Invalid mnemonic (failed BIP39 validation)')
        }
        const wallet = StellarHDWallet.fromMnemonic(mnemonic)
        let account0 = wallet.getPublicKey(0)
        console.log("Account0 pubkey: ", account0)
        let secret0 = wallet.getSecret(0)
        console.log("Account0 privkey: ", secret0)
        console.log()
        
        let account1 = wallet.getPublicKey(1)
        console.log("Account1 pubkey: ", account1)
        let secret1 = wallet.getSecret(1)
        console.log("Account1 privkey: ",secret1)
        console.log()
        
        let account2 = wallet.getPublicKey(2)
        console.log("Account2 pubkey: ", account2)
        let secret2 = wallet.getSecret(2)
        console.log("Account2 privkey: ", secret2)
        console.log()
        
        let account3 = wallet.getPublicKey(3)
        console.log("Account3 pubkey: ", account3)
        let secret3 = wallet.getSecret(3)
        console.log("Account3 privkey: ", secret3)
        console.log()
        
        let account4 = wallet.getPublicKey(4)
        console.log("Account4 pubkey: ", account4)
        let secret4 = wallet.getSecret(4)
        console.log("Account4 privkey: ", secret4)
        console.log()
    } catch (err) {
        console.error("Invalid mnemonic:", err && err.message ? err.message : err)
        process.exit(1)
    } finally {
        rl.close()
    }
})