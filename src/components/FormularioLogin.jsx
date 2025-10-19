import React from 'react';
import InputField from './InputField';

const FormularioLogin = () => {
  const [usuario, setUsuario] = React.useState('');
  const [senha, setSenha] = React.useState('');
  
  const isFormValid = usuario && senha;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert('Login Enviado (Simulação)');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <InputField 
        placeholder="Número de telefone, nome da conta ou ..." 
        value={usuario} 
        onChange={(e) => setUsuario(e.target.value)} 
      />
      <InputField 
        type="password" 
        placeholder="Senha" 
        value={senha} 
        onChange={(e) => setSenha(e.target.value)} 
      />

      <button
        type="submit"
        className={`w-full text-white font-semibold text-sm py-2 rounded-lg mb-4 transition duration-150 ${
          isFormValid
            ? 'bg-insta-blue hover:bg-blue-600' 
            : 'bg-blue-300 cursor-not-allowed' 
        }`}
        disabled={!isFormValid}
      >
        Iniciar Sessão
      </button>


      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-4 text-xs font-semibold text-gray-500">OU</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      <button className="w-full text-insta-link font-semibold text-sm py-1 mb-4 flex items-center justify-center">
        <span className="mr-2 text-base font-bold text-blue-800">f</span>
        Iniciar sessão com o Facebook
      </button>

      <div className="text-center mt-2">
          <a href="#" className="text-insta-link text-xs">
              Esqueceu a senha?
          </a>
      </div>
    </form>
  );
};

export default FormularioLogin;