import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { supabase } from "../services/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [sessao, setSessao] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const recuperandoRef = useRef(false);

    useEffect(() => {
        // Pega o login que já estava guardado no aparelho, se houver
        supabase.auth.getSession().then(({ data }) => {
            setSessao(data.session);
            setCarregando(false);
        });

        // Fica escutando: entrou, saiu, o login foi renovado...
        const { data: escuta } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
            // Durante a recuperação de senha, ignora a sessão temporária
            if (recuperandoRef.current) return;
            setSessao(novaSessao);
        });

        return () => escuta.subscription.unsubscribe();
    }, []);

    const iniciarRecuperacao = () => {
        recuperandoRef.current = true;
    };

    const finalizarRecuperacao = async () => {
        await supabase.auth.signOut();
        recuperandoRef.current = false;
        setSessao(null);
    };

    return (
        <AuthContext.Provider value={{ sessao, carregando, iniciarRecuperacao, finalizarRecuperacao }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}