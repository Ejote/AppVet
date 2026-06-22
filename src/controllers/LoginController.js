export const useLoginController = (navigation) => {
  
  const handleLogin = (email, password) => {
    
    if (email.trim() === '' || password.trim() === '') {
      alert('Por favor, llena todos los campos');
      return;
    }

    if (email === 'martha@animalitos.com' && password === '123456') {
        navigation.replace('Main'); 
    } else {
      alert('Correo o contraseña incorrectos');
    }
  };

  return {
    handleLogin,
  };
};