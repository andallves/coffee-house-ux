/// <reference types="vite/client" />

interface ImportMetaEnv {
	/** URL da API de pedidos. Sem ela, o envio é simulado. */
	readonly VITE_API_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
