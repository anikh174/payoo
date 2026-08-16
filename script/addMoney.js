document.getElementById('add-money-btn').addEventListener('click', function(){
    //1- get bank account
    const bankAccount = getValueFormInput('add-money-bank');
    if (bankAccount == 'Select Bank'){
        alert('please select a bank');
        return;
    }

    //2- get bank account number
    const accNo = getValueFormInput('add-money-number');
    if (accNo.length != 11){
        alert('invalid acc no');
        return;
    }

    //3- get amount
    const amount = getValueFormInput('add-money-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(amount);
    console.log(newBalance);

    const pin = getValueFormInput('add-money-pin');
    if (pin == "1234"){
        alert(`Add money success from ${bankAccount} to ${new Date()}`);
        setBalance(newBalance);
        addTransaction({ type: 'add-money', amount: Number(amount), meta: `${bankAccount} • ${accNo}` });
    }
    else{
        alert('Invalid pin');
        return;
    }
});