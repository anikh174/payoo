document.getElementById('login-btn').addEventListener('click', function () {
  //1- get the mobile number input
  const contactNumber = getValueFormInput('input-number');

  //2- get the pin input
  const pin = getValueFormInput('input-pin');

  //3- match number & pin
  if (contactNumber == '01518953763' && pin == '1234') {
    //if value true
    showToast('Login successful. Welcome back!', 'success');
    setTimeout(() => window.location.assign('home.html'), 600);
  } else {
    //if value false
    showToast('Invalid mobile number or PIN', 'error');
  }
});
