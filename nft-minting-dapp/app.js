const connectWalletBtn = document.getElementById('connect-wallet');
const walletAddressText = document.getElementById('wallet-address');
const walletAddrSpan = document.querySelector('#wallet-address span');
const mintSection = document.getElementById('mint-section');
const mintBtn = document.getElementById('mint-button');
const statusText = document.getElementById('status-text');

let provider;
let signer;
let userAddress;

// Mock Contract ABI + Address for demonstration
const contractAddress = "0xYourMockContractAddressHere1234567890ABC";

connectWalletBtn.addEventListener('click', async () => {
    // Check if Ethereum provider is injected by extension like MetaMask
    if (typeof window.ethereum !== 'undefined') {
        try {
            connectWalletBtn.innerText = "جاري الربط...";
            // Request account access
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            userAddress = accounts[0];
            
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();

            walletAddrSpan.innerText = userAddress.substring(0,6) + "..." + userAddress.substring(38);
            walletAddressText.classList.remove('hidden');
            connectWalletBtn.classList.add('hidden');
            mintSection.classList.remove('hidden');
            
        } catch (error) {
            console.error("User rejected the request or error occurred", error);
            connectWalletBtn.innerText = "🔌 ربط المحفظة";
            alert("حدث خطأ أثناء الاتصال بالمحفظة. تأكد من إعدادت MetaMask أو من موافقتك على الربط.");
        }
    } else {
        alert("لم يتم العثور على محفظة ويب 3. يرجى تثبيت إضافة MetaMask لمتصفحك.");
    }
});

mintBtn.addEventListener('click', async () => {
    statusText.innerText = "جاري إرسال المعاملة والتوقيع...";
    statusText.style.color = "#F59E0B"; // yellow-ish
    
    // Simulate smart contract interaction (waiting for transaction)
    setTimeout(() => {
        statusText.style.color = "#10B981"; // green success
        statusText.innerText = `🎉 مبروك! تم سك الـ NFT بنجاح وتمت إضافتها لسلاسل الكتل!`;
    }, 2500);
});
