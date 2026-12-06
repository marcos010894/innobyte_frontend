/**
 * Página /sso-token — mostra o token SSO do cliente pra copiar no InnoFiscal.
 */
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getMySsoToken } from '../services/sso.service';

const SsoToken = () => {
  const [token, setToken] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await getMySsoToken();
      if (result.success && result.data) {
        setToken(result.data.sso_token);
      } else {
        toast.error(result.message || 'Não foi possível carregar o token SSO.');
      }
      setLoading(false);
    })();
  }, []);

  const handleCopy = async () => {
    if (!token) return;
    try {
      await navigator.clipboard.writeText(token);
      toast.success('Token copiado para a área de transferência.');
    } catch {
      toast.error('Não foi possível copiar. Copie manualmente.');
    }
  };

  const displayed = reveal ? token : token.replace(/./g, '•');

  return (
    <div className="p-4 sm:p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-key text-primary"></i>
          Token SSO
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Use este token para acessar o módulo Etiquetas diretamente do InnoFiscal
          sem precisar digitar sua senha.
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Seu token SSO
        </label>

        {loading ? (
          <div className="h-10 bg-gray-100 rounded animate-pulse" />
        ) : (
          <div className="flex items-stretch gap-2">
            <input
              type="text"
              readOnly
              value={displayed}
              className="flex-1 border border-gray-300 rounded px-3 py-2 font-mono text-sm bg-gray-50 focus:outline-none"
              onFocus={(e) => e.target.select()}
            />
            <button
              type="button"
              onClick={() => setReveal((v) => !v)}
              className="px-3 py-2 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50"
              title={reveal ? 'Ocultar' : 'Revelar'}
            >
              <i className={`fas ${reveal ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 bg-primary text-white rounded text-sm hover:opacity-90"
            >
              <i className="fas fa-copy mr-2"></i>
              Copiar
            </button>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <h2 className="font-semibold text-blue-900 mb-2">Como usar</h2>
        <ol className="list-decimal list-inside text-sm text-blue-900 space-y-1">
          <li>Abra o InnoFiscal e vá em <strong>Configurações → Integração Etiquetas</strong>.</li>
          <li>Cole este token no campo indicado e salve.</li>
          <li>
            Pronto. Ao clicar em <strong>Etiquetas</strong> no menu do InnoFiscal
            você entrará automaticamente aqui.
          </li>
        </ol>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-sm text-amber-900">
          <i className="fas fa-exclamation-triangle mr-2"></i>
          <strong>Trate este token como uma senha.</strong> Qualquer pessoa com ele pode
          acessar sua conta via SSO. Não compartilhe nem publique em locais públicos.
        </p>
      </div>
    </div>
  );
};

export default SsoToken;
