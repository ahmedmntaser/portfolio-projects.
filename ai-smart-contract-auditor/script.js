document.getElementById('audit-button').addEventListener('click', function() {
    const code = document.getElementById('code-editor').value;
    
    if (code.trim().length === 0) {
        alert("الرجاء إدراج كود العقد قبل بدء الفحص.");
        return;
    }
    
    const resultsSection = document.getElementById('results-section');
    const loading = document.getElementById('loading');
    const reportContent = document.getElementById('report-content');
    
    // reset UI
    resultsSection.classList.remove('hidden');
    loading.classList.remove('hidden');
    reportContent.classList.add('hidden');
    
    // Simulate AI processing time
    setTimeout(() => {
        loading.classList.add('hidden');
        reportContent.classList.remove('hidden');
    }, 2500);
});
