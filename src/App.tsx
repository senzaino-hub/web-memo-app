import { useState, useEffect } from "react";
import "./App.css";

type Note = {
  id: number;
  title: string;
  content: string;
};

function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem("web-memo-notes");

    if (savedNotes) {
      return JSON.parse(savedNotes);
    }
    return [
      { id: 1, title: "買い物リスト", content: "牛乳、パン、卵を買う。" },
      {
        id: 2,
        title: "Reactの学習",
        content: "コンポーネントとuseStateについて学ぶ。",
      },
      {
        id: 3,
        title: "アプリのアイデア",
        content: "Webメモアプリの機能を考える。",
      },
    ];
  });

  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);

  const selectedNote = notes.find((note) => note.id === selectedNoteId);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.toLowerCase();

    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    localStorage.setItem("web-memo-notes", JSON.stringify(notes));
    console.log(localStorage.getItem("web-memo-notes"));
  }, [notes]);

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Web Memo</h1>

        <button
          onClick={() => {
            const newNote = {
              id: Date.now(),
              title: "新しいメモ",
              content: "",
            };

            setNotes([...notes, newNote]);
            setSelectedNoteId(newNote.id);
          }}
        >
          ＋ 新しいメモ
        </button>

        <nav>
          <ul>
            <li>すべてのメモ</li>
            <li>お気に入り</li>
          </ul>

          <h3>カテゴリ</h3>

          <ul>
            <li>仕事</li>
            <li>学習</li>
            <li>プライベート</li>
          </ul>
        </nav>
      </aside>

      <main className="notes-list">
        <div className="notes-header">
          <h2>すべてのメモ</h2>
          <span>3件</span>
        </div>
        <input
          type="text"
          placeholder="メモを検索..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {filteredNotes.map((note) => (
          <div
            className="note-item"
            key={note.id}
            onClick={() => setSelectedNoteId(note.id)}
          >
            <h3>{note.title}</h3>
            <p>{note.content}</p>
          </div>
        ))}
      </main>

      <section className="note-editor">
        <div className="editor-header">
          <span>メモを編集中</span>
          <button
            onClick={() => {
              if (!selectedNote) return;

              setNotes(notes.filter((note) => note.id !== selectedNote.id));

              setSelectedNoteId(null);
            }}
          >
            削除
          </button>
        </div>

        <input
          type="text"
          placeholder="タイトルを入力"
          className="editor-title"
          value={selectedNote ? selectedNote.title : ""}
          onChange={(e) => {
            if (!selectedNote) return;

            setNotes(
              notes.map((note) =>
                note.id === selectedNote.id
                  ? { ...note, title: e.target.value }
                  : note,
              ),
            );
          }}
        />

        <textarea
          placeholder="メモの内容を入力"
          className="editor-content"
          value={selectedNote ? selectedNote.content : ""}
          onChange={(e) => {
            if (!selectedNote) return;

            setNotes(
              notes.map((note) =>
                note.id === selectedNote.id
                  ? { ...note, content: e.target.value }
                  : note,
              ),
            );
          }}
        />

        <div className="editor-footer">
          <span>最終更新：未保存</span>
        </div>
      </section>
    </div>
  );
}

export default App;
