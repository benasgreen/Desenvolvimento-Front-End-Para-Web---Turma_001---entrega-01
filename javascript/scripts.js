// scripts.js
document.addEventListener('DOMContentLoaded', ()=>{
    const ano = new Date().getFullYear();
    const el = document.getElementById('ano');
    if(el) el.textContent = ano;
    
    
    // menu toggle simples
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    if(toggle && menu){
    toggle.addEventListener('click', ()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    if(menu.hasAttribute('hidden')) menu.removeAttribute('hidden'); else menu.setAttribute('hidden','');
    });
    }
    
    
    // máscaras: CPF, telefone, CEP
    const cpf = document.getElementById('cpf');
    const tel = document.getElementById('telefone');
    const cep = document.getElementById('cep');
    
    
    function onlyDigits(v){return v.replace(/\D/g,'');}
    
    
    if(cpf){
    cpf.addEventListener('input', e=>{
    let v = onlyDigits(e.target.value).slice(0,11);
    v = v.replace(/(\d{3})(\d)/,'$1.$2');
    v = v.replace(/(\d{3})\.(\d{3})(\d)/,'$1.$2.$3');
    v = v.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})/,'$1.$2.$3-$4');
    e.target.value = v;
    });
    }
    
    
    if(tel){
    tel.addEventListener('input', e=>{
    let v = onlyDigits(e.target.value).slice(0,11);
    v = v.replace(/(\d{2})(\d)/,'($1) $2');
    v = v.replace(/(\(\d{2}\) \d{5})(\d{4})?/, '$1-$2');
    e.target.value = v;
    });
    }
    
    
    if(cep){
    cep.addEventListener('input', e=>{
    let v = onlyDigits(e.target.value).slice(0,8);
    v = v.replace(/(\d{5})(\d)/,'$1-$2');
    e.target.value = v;
    });
    }
    
    
    // validação customizada simples (melhor usar validação no backend)
    const form = document.getElementById('form-cadastro');
    if(form){
    form.addEventListener('submit', e=>{
    if(!form.checkValidity()){
    e.preventDefault();
    form.reportValidity();
    } else {
    // Exemplo: enviar via fetch para API (não implementada neste escopo)
    e.preventDefault();
    alert('Formulário válido — aqui você faria o envio via AJAX / POST.');
    }
    });
    }
    });