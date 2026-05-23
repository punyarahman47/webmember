const GAS_URL = "https://script.google.com/macros/library/d/14OR0W8c71SvuiJI3mIavVolkCS-ajUzEeUBn4mpssWmbIsSa8faM_1LA/2";

async function daftarMember() {
    const data = {
        action: "register",
        nama: document.getElementById('nama').value,
        wa: document.getElementById('wa').value,
        email: document.getElementById('email').value,
        username: document.getElementById('username').value,
        password: document.getElementById('password').value
    };

    const response = await fetch(GAS_URL, {
        method: 'POST',
        body: JSON.stringify(data)
    });
    
    alert("Data berhasil dikirim! Silahkan transfer ke BCA 6000-4248-01 a/n Abdul Rahman.");
}
