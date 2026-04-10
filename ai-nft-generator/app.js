const connectBtn = document.getElementById('connect-wallet');
const walletLabel = document.getElementById('wallet-address');
const promptInput = document.getElementById('prompt');
const generateBtn = document.getElementById('generate-btn');
const mintBtn = document.getElementById('mint-btn');
const generatedImg = document.getElementById('generated-img');
const placeholderText = document.getElementById('placeholder-text');
const loadingSpinner = document.getElementById('loading-spinner');
const statusMsg = document.getElementById('status-msg');

let userAddress = null;

// Connecting MetaMask
connectBtn.addEventListener('click', async () => {
    if (typeof window.ethereum !== 'undefined') {
        try {
            connectBtn.innerText = "جاري الربط...";
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            userAddress = accounts[0];
            
            const shortAddr = userAddress.substring(0, 6) + "..." + userAddress.substring(38);
            walletLabel.innerText = "متصل: " + shortAddr;
            walletLabel.classList.remove('hidden');
            connectBtn.classList.add('hidden');
            
            // Enable mint if image is already generated
            if(!generatedImg.classList.contains('hidden')){
                mintBtn.disabled = false;
            }
        } catch(e) {
            connectBtn.innerText = "ربط MetaMask";
            alert("حدث خطأ، أو قمت بإلغاء الربط.");
        }
    } else {
        alert("يرجى تثبيت إضافة MetaMask للمتصفح!");
    }
});

// Generate AI Image (Simulation)
generateBtn.addEventListener('click', () => {
    const text = promptInput.value.trim();
    if(text.length === 0) {
        alert("اكتب وصفاً أولاً في المربع النصي!");
        return;
    }
    
    // UI Update
    generateBtn.disabled = true;
    mintBtn.classList.add('hidden');
    mintBtn.disabled = true;
    statusMsg.innerText = "جاري مخاطبة محرك الذكاء الاصطناعي لتوليد العمل الفني... يرجى الانتظار.";
    statusMsg.style.color = "#f59e0b"; // yellow
    
    placeholderText.classList.add('hidden');
    generatedImg.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');
    
    // Simulate API delay (3 seconds)
    setTimeout(() => {
        // Mock Images based on random number to make it look dynamic
        const randomSeed = Math.floor(Math.random() * 1000);
        // Using Lorem Picsum for high quality random abstract images placeholder
        const imageUrl = `https://picsum.photos/seed/${randomSeed}/500/500`;
        
        generatedImg.src = imageUrl;
        generatedImg.onload = () => {
            loadingSpinner.classList.add('hidden');
            generatedImg.classList.remove('hidden');
            
            generateBtn.disabled = false;
            statusMsg.innerText = "✅ تمت عملية التوليد بنجاح! الصورة جاهزة للسك في البلوكشين.";
            statusMsg.style.color = "#4ade80"; // green
            
            mintBtn.classList.remove('hidden');
            if(userAddress) {
                mintBtn.disabled = false;
            } else {
                mintBtn.disabled = true; // wait for wallet connect
                statusMsg.innerText += " (لا تنس ربط محفظتك أولاً للتمكن من السك)";
            }
        };
    }, 3500);
});

// Minting simulation
mintBtn.addEventListener('click', () => {
    if(!userAddress) return;
    
    mintBtn.innerText = "⏳ جاري إرسال المعاملة للبلوكشين وتأكيدها...";
    mintBtn.disabled = true;
    
    setTimeout(() => {
        mintBtn.innerText = "🎉 تم سك العملة بنجاح!";
        mintBtn.style.background = "#4ade80";
        mintBtn.style.color = "#000";
        
        setTimeout(()=>{
            mintBtn.innerText = "🚀 سكّ صورة جديدة كـ NFT";
            mintBtn.style.background = "var(--gold)";
            mintBtn.style.color = "#fff";
            mintBtn.disabled = false;
        }, 6000)
    }, 3000);
});
