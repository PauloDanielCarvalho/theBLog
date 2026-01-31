'use client';

import ErrorMessage from "@/components/ErrorMessage";
import { useEffect } from "react";

type RootErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function RootErrorPage({error}: RootErrorPageProps) {
  useEffect(() => {
    // console.error(error);
  }, [error]);
  return <ErrorMessage pageTitle="Erro ao carregar a página" contentTitle="Erro" content="Erro ao carregar a página. Tente novamente mais tarde." />;
}