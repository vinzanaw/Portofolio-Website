const nama = document.querySelector('input[name="Nama"');
const email = document.querySelector('input[name="Email"');
const pesan = document.querySelector('input[name="Message"');
const button = document.querySelector('btn-submit');
const form = document.querySelector('form');

button.addEventListener('click', () => {
    form.submit ();
    nama.value ='';
    email.value ='';
    pesan.value ='';
})
