import React from 'react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Camera, Globe, MessageSquare, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t-8 border-brand-blue pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Mission */}
          <div className="md:col-span-2">
            <BrandLogo />
            <p className="mt-6 text-gray-600 font-medium max-w-md">
              O maior portal de notícias em tempo real focado exclusivamente na Zona Sul do Rio de Janeiro. Segurança, trânsito e comunidade com a agilidade que você precisa.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="https://www.instagram.com/zonasulurgente/" target="_blank" className="p-2 bg-gray-100 hover:bg-brand-red hover:text-white transition-colors rounded-full">
                <Camera size={24} />
              </a>
              <a href="#" className="p-2 bg-gray-100 hover:bg-brand-blue hover:text-white transition-colors rounded-full">
                <Globe size={24} />
              </a>
              <a href="#" className="p-2 bg-gray-100 hover:bg-brand-blue hover:text-white transition-colors rounded-full">
                <MessageSquare size={24} />
              </a>
              <a href="#" className="p-2 bg-gray-100 hover:bg-green-500 hover:text-white transition-colors rounded-full">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Categorias</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-gray-600 font-bold hover:text-brand-red uppercase tracking-tight">Segurança</a></li>
              <li><a href="#" className="text-gray-600 font-bold hover:text-brand-red uppercase tracking-tight">Trânsito</a></li>
              <li><a href="#" className="text-gray-600 font-bold hover:text-brand-red uppercase tracking-tight">Comunidade</a></li>
              <li><a href="#" className="text-gray-600 font-bold hover:text-brand-red uppercase tracking-tight">Eventos</a></li>
              <li><a href="#" className="text-gray-600 font-bold hover:text-brand-red uppercase tracking-tight">Utilidade Pública</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Contato</h3>
            <ul className="flex flex-col gap-3">
              <li className="text-gray-600 font-bold uppercase tracking-tight">Anuncie Conosco</li>
              <li className="text-gray-600 font-bold uppercase tracking-tight">Reporte uma Notícia</li>
              <li className="text-gray-600 font-bold uppercase tracking-tight">Parcerias</li>
              <li className="mt-4">
                <a href="mailto:contato@zonasulurgente.com.br" className="bg-brand-red text-white px-4 py-2 rounded font-black text-xs uppercase inline-block">
                  Enviar E-mail
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <span>&copy; {new Date().getFullYear()} ZONA SUL URGENTE. TODOS OS DIREITOS RESERVADOS.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black">Privacidade</a>
            <a href="#" className="hover:text-black">Termos de Uso</a>
            <a href="#" className="hover:text-black">Desenvolvido por Antigravity AI</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
