import { useState } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [alunos, setAlunos] = useState([]);

  function adicionarAluno(e) {
  e.preventDefault();

  const n1 = parseFloat(nota1);
  const n2 = parseFloat(nota2);
  const media = (n1 + n2) / 2;

  let situacao = "";
  let classe = "";

  if (media === 10) {
    situacao = "Aprovadíssimo";
    classe = "aprovado-max";
  } else if (media >= 7) {
    situacao = "Aprovado";
    classe = "aprovado";
  } else if (media <= 4) {
    situacao = "Reprovadíssimo";
    classe = "reprovado-max";
  } else {
    situacao = "Reprovado";
    classe = "reprovado";
  }

  const novoAluno = {
    nome,
    nota1: n1,
    nota2: n2,
    media: media.toFixed(1),
    situacao,
    classe,
  };

  setAlunos([...alunos, novoAluno]);

  setNome("")
  setNota1("");
  setNota2("");
}

  function limparLista() {
    setAlunos([]);
  }

  function removerAluno(index) {
    const novaLista = alunos.filter((_, i) => i !== index);
    setAlunos(novaLista);
  }

  return (
    <div className="container">
      <h1>JULGAMENTO FINAL - NOTAS DOS ALUNOS</h1>

      <form onSubmit={adicionarAluno} className="form">
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do aluno"
          required
        />

        <input
          type="number"
          value={nota1}
          onChange={(e) => setNota1(e.target.value)}
          placeholder="Nota 1"
          required
        />

        <input
          type="number"
          value={nota2}
          onChange={(e) => setNota2(e.target.value)}
          placeholder="Nota 2"
          required
        />

        <button type="submit">Adicionar Aluno</button>
        <button type="button" onClick={limparLista}>
          Limpar Lista
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nome do Condenado</th>
            <th>Nota 1</th>
            <th>Nota 2</th>
            <th>Média</th>
            <th>Situação do pobre coitado</th>
          </tr>
        </thead>

        <tbody>
          {alunos.map((aluno, index) => (
            <tr
              key={index}
              className={aluno.class}
              onClick={() => removerAluno(index)}
            >
              <td>{aluno.nome}</td>
              <td>{aluno.nota1}</td>
              <td>{aluno.nota2}</td>
              <td>{aluno.media}</td>
              <td>{aluno.situacao}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer>Atenção! Ao clicar em um dos nomes da tabela, ele será deletado.</footer>
    </div>
  );
}

export default App;
