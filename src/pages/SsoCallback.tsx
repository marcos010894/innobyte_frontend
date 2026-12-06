/**
 * Página /sso — callback do SSO vindo do InnoFiscal (ou outra plataforma parceira).
 *
 * Fluxo esperado:
 * 1. Parceiro gera um ticket via POST /api/sso/ticket (server-to-server).
 * 2. Parceiro redireciona o browser do cliente pra /sso?ticket=XYZ.
 * 3. Essa página troca o ticket por um JWT normal e navega pra /.
 */
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ssoExchange } from '../services/auth.service';
import { useAuth } from '../hooks/useAuth';

const SsoCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loadUser } = useAuth();
  const [status, setStatus] = useState<'loading' | 'error'>('loading');
  const [message, setMessage] = useState('Entrando na sua conta...');
  const didRun = useRef(false); // Previne double-run do React StrictMode (ticket é uso único)

  useEffect(() => {
    if (didRun.current) return;
    didRun.current = true;

    const ticket = searchParams.get('ticket');

    if (!ticket) {
      setStatus('error');
      setMessage('Link SSO inválido (ticket ausente).');
      toast.error('Link SSO inválido.');
      setTimeout(() => navigate('/login', { replace: true }), 1500);
      return;
    }

    (async () => {
      const result = await ssoExchange(ticket);
      if (result.success) {
        await loadUser();
        navigate('/', { replace: true });
      } else {
        setStatus('error');
        setMessage(result.message || 'Não foi possível acessar via SSO.');
        toast.error(result.message || 'Não foi possível acessar via SSO.');
        setTimeout(() => navigate('/login', { replace: true }), 2000);
      }
    })();
  }, [searchParams, navigate, loadUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-md rounded-lg p-8 max-w-md w-full text-center">
        {status === 'loading' ? (
          <>
            <div className="mx-auto h-10 w-10 rounded-full border-4 border-gray-200 border-t-blue-600 animate-spin mb-4" />
            <h1 className="text-lg font-semibold text-gray-800 mb-2">Autenticando...</h1>
            <p className="text-sm text-gray-500">{message}</p>
          </>
        ) : (
          <>
            <div className="mx-auto h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <span className="text-red-600 text-xl font-bold">!</span>
            </div>
            <h1 className="text-lg font-semibold text-gray-800 mb-2">Falha no SSO</h1>
            <p className="text-sm text-gray-500">{message}</p>
            <p className="text-xs text-gray-400 mt-4">Redirecionando para o login...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default SsoCallback;
