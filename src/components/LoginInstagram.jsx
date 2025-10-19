import React from 'react';
import FormularioLogin from './FormularioLogin';
import InstagramLogo from './InstagramLogo';

const LoginInstagram = () => {
  return (
    <main className="flex justify-center items-center w-full h-screen"> 
      
      <div className="flex w-full max-w-6xl justify-center">

        {/* COLUNA ESQUERDA: SUA IMAGEM "imgaolado.png" */}
        <div 
          // Hidden em mobile, flex em desktop para mostrar a imagem
          className="hidden md:flex justify-center items-center w-[480px] h-[580px] mr-12 relative"
        >
            {/* Sua imagem imgaolado.png */}
            <img 
                src="/imgaolado.png" // Caminho para a sua imagem na pasta public/
                alt="Imagens flutuantes do Instagram"
                // Ajustes de estilo para a imagem se adaptar ao container
                className="w-full h-full object-contain" 
            />
        </div>

        {/* COLUNA DIREITA: FORMULÁRIO DE LOGIN */}
        <div className="w-full max-w-[360px] flex flex-col px-4 sm:px-0 mx-auto md:mx-0">
          
          <div className="bg-white border border-insta-border p-8 pt-4 pb-4">
            <div className="flex justify-center mb-8 mt-4"> 
              <InstagramLogo />
            </div>

            <FormularioLogin />
          </div>
          
          <div className="bg-white border border-insta-border p-4 text-center text-sm mt-2">
            <p>
              Não tem uma conta?{' '}
              <a href="#" className="text-insta-link font-semibold">
                Cadastre-se
              </a>
            </p>
          </div>
          
        </div>
      </div>
    </main>
  );
};

export default LoginInstagram;