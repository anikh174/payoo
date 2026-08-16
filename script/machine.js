//machine id -> input value
function getValueFormInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  console.log(id, value);
  return value;
}

//machine ->balance
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log('current balance', Number(balance));
    return Number(balance);
}

//machine value -> set balance
function setBalance (value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

//machine id > hide all > show id
function showOnly(id){
    const sections = document.querySelectorAll('.service-section');

    //hidden all
    sections.forEach(section => section.classList.add('hidden'));

    //show select id
    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}
