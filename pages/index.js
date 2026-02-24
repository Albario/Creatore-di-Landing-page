import React, { useState } from 'react';

export default function LandingBuilder() {
  // --- 1. SETTINGS GENERALI (LOGO, SEO, PRIVACY) ---
  const [logo, setLogo] = useState(
    'https://via.placeholder.com/150x50?text=LOGO'
  );
  const [coloreBrand, setColoreBrand] = useState('#0070f3');
  const [globalBg, setGlobalBg] = useState('#ffffff');
  const [seo, setSeo] = useState({
    title: 'La mia Landing Page',
    desc: 'Descrizione per Google',
  });
  const [privacyLink, setPrivacyLink] = useState('#');

  // --- 2. STATO SEZIONI (LA STRUTTURA PERFETTA) ---
  const [sections, setSections] = useState([
    {
      id: 1,
      type: 'hero',
      testo: 'Titolo Hero Impattante',
      layout: 'row',
      bg: '#ffffff',
      img: 'https://via.placeholder.com/800x400',
      btnTxt: 'SCOPRI',
      btnBg: '#0070f3',
    },
    {
      id: 2,
      type: 'info',
      titolo: 'Sezione Informazioni',
      desc: 'Dettagli preziosi sul tuo servizio.',
      layout: 'row-reverse',
      bg: '#f9f9f9',
      img: 'https://via.placeholder.com/800x400',
      btnTxt: 'APPROFONDISCI',
      btnBg: '#0070f3',
    },
    {
      id: 3,
      type: 'features',
      titolo: 'I Nostri Punti di Forza',
      bg: '#ffffff',
      items: [
        { id: 101, icon: '🚀', tit: 'Velocità', desc: 'Risultati immediati.' },
      ],
    },
    {
      id: 4,
      type: 'reviews',
      titolo: 'Cosa dicono di noi',
      bg: '#f4f4f4',
      items: [
        {
          id: 201,
          nome: 'Mario Rossi',
          txt: 'Esperienza fantastica!',
          img: 'https://i.pravatar.cc/150?u=1',
        },
      ],
    },
    {
      id: 5,
      type: 'cta',
      titolo: 'Pronto a iniziare?',
      bg: '#0070f3',
      btnTxt: 'PARTI ORA',
      btnBg: '#ffffff',
      btnColor: '#0070f3',
    },
    {
      id: 6,
      type: 'form',
      titolo: 'Contattaci',
      bg: '#ffffff',
      btnTxt: 'INVIA ORA',
      actionUrl: '',
    },
    { id: 7, type: 'iframe', titolo: 'Mappa o Video', url: '', bg: '#f4f4f4' },
    {
      id: 8,
      type: 'faq',
      titolo: 'Domande Frequenti',
      bg: '#ffffff',
      layout: 'row',
      img: 'https://via.placeholder.com/800x400',
      items: [{ id: 301, q: 'È difficile?', a: 'No, è semplicissimo.' }],
    },
  ]);

  // --- 3. LOGICA DI GESTIONE ---
  const handleLocalImage = (e, callback) => {
    const file = e.target.files[0];
    if (file) callback(URL.createObjectURL(file));
  };

  const updateSection = (id, field, value) =>
    setSections(
      sections.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  const updateSubItem = (sectionId, itemId, field, value) =>
    setSections(
      sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: s.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item
              ),
            }
          : s
      )
    );

  const addSubItem = (sectionId, type) => {
    const newItem =
      type === 'faq'
        ? { id: Date.now(), q: 'Domanda', a: 'Risposta' }
        : type === 'reviews'
        ? {
            id: Date.now(),
            nome: 'Nome Utente',
            txt: 'Recensione...',
            img: 'https://i.pravatar.cc/150',
          }
        : { id: Date.now(), icon: '✨', tit: 'Titolo', desc: 'Descrizione' };
    setSections(
      sections.map((s) =>
        s.id === sectionId ? { ...s, items: [...s.items, newItem] } : s
      )
    );
  };

  const moveSection = (index, direction) => {
    const newSections = [...sections];
    const target = index + direction;
    if (target >= 0 && target < newSections.length) {
      [newSections[index], newSections[target]] = [
        newSections[target],
        newSections[index],
      ];
      setSections(newSections);
    }
  };

  const duplicateSection = (section) =>
    setSections([
      ...sections,
      { ...JSON.parse(JSON.stringify(section)), id: Date.now() },
    ]);

  const downloadHTML = () => {
    const previewHtml = document.getElementById('preview-area').innerHTML;
    const fullHtml = `<!DOCTYPE html><html lang="it"><head><meta charset="UTF-8"><title>${seo.title}</title><meta name="description" content="${seo.desc}"><style>body{margin:0;font-family:sans-serif;background:${globalBg};}section{overflow:hidden;}img{max-width:100%;height:auto;}details summary{list-style:none;cursor:pointer;}</style></head><body>${previewHtml}</body></html>`;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'landing.html';
    link.click();
  };

  // --- STILI SIDEBAR ---
  const inputStyle = {
    width: '100%',
    padding: '8px',
    backgroundColor: '#000',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '5px',
    fontSize: '12px',
    marginBottom: '8px',
  };
  const labelStyle = {
    fontSize: '10px',
    color: '#aaa',
    fontWeight: 'bold',
    marginBottom: '4px',
    display: 'block',
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        background: '#000',
        color: '#fff',
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: '480px',
          padding: '20px',
          overflowY: 'auto',
          borderRight: '1px solid #333',
          background: '#111',
        }}
      >
        <h2 style={{ color: coloreBrand }}>⚙️ Impostazioni Generali</h2>
        <div
          style={{
            background: '#222',
            padding: '15px',
            borderRadius: '10px',
            marginBottom: '20px',
          }}
        >
          <label style={labelStyle}>LOGO AZIENDALE</label>
          <input
            type="file"
            onChange={(e) => handleLocalImage(e, setLogo)}
            style={{ fontSize: '10px', marginBottom: '5px' }}
          />
          <label style={labelStyle}>SEO TITOLO</label>
          <input
            value={seo.title}
            onChange={(e) => setSeo({ ...seo, title: e.target.value })}
            style={inputStyle}
          />
          <label style={labelStyle}>PRIVACY URL</label>
          <input
            value={privacyLink}
            onChange={(e) => setPrivacyLink(e.target.value)}
            style={inputStyle}
          />
          <label style={labelStyle}>SFONDO PAGINA</label>
          <input
            type="color"
            value={globalBg}
            onChange={(e) => setGlobalBg(e.target.value)}
            style={{ width: '100%', height: '30px' }}
          />
        </div>

        <button
          onClick={downloadHTML}
          style={{
            width: '100%',
            padding: '15px',
            background: coloreBrand,
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginBottom: '30px',
          }}
        >
          📥 SCARICA INDEX.HTML
        </button>

        {sections.map((s, index) => (
          <div
            key={s.id}
            style={{
              background: '#222',
              padding: '15px',
              borderRadius: '10px',
              marginBottom: '20px',
              border: '1px solid #444',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <b style={{ color: coloreBrand }}>{s.type.toUpperCase()}</b>
              <div>
                <button onClick={() => moveSection(index, -1)}>↑</button>
                <button onClick={() => moveSection(index, 1)}>↓</button>
                {s.type === 'info' && (
                  <button onClick={() => duplicateSection(s)}>👯</button>
                )}
                <button
                  onClick={() =>
                    setSections(sections.filter((x) => x.id !== s.id))
                  }
                  style={{ color: 'red' }}
                >
                  ✕
                </button>
              </div>
            </div>

            <label style={labelStyle}>SFONDO SEZIONE</label>
            <input
              type="color"
              value={s.bg}
              onChange={(e) => updateSection(s.id, 'bg', e.target.value)}
              style={{ width: '100%', height: '25px', marginBottom: '10px' }}
            />

            {(s.type === 'hero' || s.type === 'info' || s.type === 'faq') && (
              <>
                <label style={labelStyle}>LAYOUT IMMAGINE</label>
                <select
                  value={s.layout}
                  onChange={(e) =>
                    updateSection(s.id, 'layout', e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="row">Destra</option>
                  <option value="row-reverse">Sinistra</option>
                  <option value="column">Sotto</option>
                  <option value="column-reverse">Sopra</option>
                </select>
                <input
                  type="file"
                  onChange={(e) =>
                    handleLocalImage(e, (url) =>
                      updateSection(s.id, 'img', url)
                    )
                  }
                  style={{ fontSize: '10px', marginBottom: '5px' }}
                />
                <input
                  value={s.img}
                  onChange={(e) => updateSection(s.id, 'img', e.target.value)}
                  style={inputStyle}
                  placeholder="URL Immagine"
                />
              </>
            )}

            <label style={labelStyle}>TITOLO / TESTO Principale</label>
            <textarea
              value={s.testo || s.titolo}
              onChange={(e) =>
                updateSection(
                  s.id,
                  s.testo ? 'testo' : 'titolo',
                  e.target.value
                )
              }
              style={inputStyle}
            />

            {s.desc !== undefined && (
              <textarea
                value={s.desc}
                onChange={(e) => updateSection(s.id, 'desc', e.target.value)}
                style={{ ...inputStyle, height: '60px' }}
                placeholder="Descrizione..."
              />
            )}

            {(s.type === 'hero' || s.type === 'info' || s.type === 'cta') && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '5px',
                }}
              >
                <input
                  value={s.btnTxt}
                  onChange={(e) =>
                    updateSection(s.id, 'btnTxt', e.target.value)
                  }
                  style={inputStyle}
                  placeholder="Testo Bottone"
                />
                <input
                  type="color"
                  value={s.btnBg}
                  onChange={(e) => updateSection(s.id, 'btnBg', e.target.value)}
                  style={{ width: '100%', height: '34px' }}
                />
              </div>
            )}

            {s.items && (
              <div
                style={{
                  marginTop: '10px',
                  borderTop: '1px solid #444',
                  paddingTop: '10px',
                }}
              >
                {s.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: '#000',
                      padding: '10px',
                      borderRadius: '5px',
                      marginBottom: '5px',
                    }}
                  >
                    {item.img !== undefined && (
                      <input
                        type="file"
                        onChange={(e) =>
                          handleLocalImage(e, (url) =>
                            updateSubItem(s.id, item.id, 'img', url)
                          )
                        }
                        style={{ fontSize: '9px', marginBottom: '5px' }}
                      />
                    )}
                    <input
                      value={item.nome || item.tit || item.q}
                      onChange={(e) =>
                        updateSubItem(
                          s.id,
                          item.id,
                          item.nome ? 'nome' : item.tit ? 'tit' : 'q',
                          e.target.value
                        )
                      }
                      style={inputStyle}
                      placeholder="Nome/Titolo"
                    />
                    <textarea
                      value={item.txt || item.desc || item.a}
                      onChange={(e) =>
                        updateSubItem(
                          s.id,
                          item.id,
                          item.txt ? 'txt' : item.desc ? 'desc' : 'a',
                          e.target.value
                        )
                      }
                      style={{ ...inputStyle, height: '40px' }}
                      placeholder="Testo..."
                    />
                  </div>
                ))}
                <button
                  onClick={() => addSubItem(s.id, s.type)}
                  style={{ width: '100%', fontSize: '10px' }}
                >
                  + AGGIUNGI
                </button>
              </div>
            )}

            {s.type === 'form' && (
              <input
                value={s.actionUrl}
                onChange={(e) =>
                  updateSection(s.id, 'actionUrl', e.target.value)
                }
                style={inputStyle}
                placeholder="Link Action (Formspree)"
              />
            )}
            {s.type === 'iframe' && (
              <input
                value={s.url}
                onChange={(e) => updateSection(s.id, 'url', e.target.value)}
                style={inputStyle}
                placeholder="URL Embed"
              />
            )}
          </div>
        ))}
      </div>

      {/* PREVIEW LIVE - L'OPERA D'ARTE */}
      <div
        id="preview-area"
        style={{
          flex: 1,
          overflowY: 'auto',
          background: globalBg,
          color: '#333',
        }}
      >
        <header
          style={{
            padding: '20px',
            background: '#fff',
            textAlign: 'center',
            borderBottom: '1px solid #eee',
          }}
        >
          <img src={logo} style={{ maxHeight: '50px' }} />
        </header>

        {sections.map((s) => {
          const containerStyle = {
            display: 'flex',
            flexDirection: s.layout,
            alignItems: 'center',
            gap: '40px',
            padding: '80px 20px',
            maxWidth: '1100px',
            margin: '0 auto',
            textAlign: s.layout?.includes('column') ? 'center' : 'left',
          };
          const buttonStyle = {
            background: s.btnBg,
            color: '#fff',
            border: 'none',
            padding: '15px 35px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '20px',
          };

          if (s.type === 'hero' || s.type === 'info')
            return (
              <section key={s.id} style={{ background: s.bg }}>
                <div style={containerStyle}>
                  <div style={{ flex: 1 }}>
                    <h1
                      style={{
                        color: s.type === 'hero' ? coloreBrand : '#222',
                        fontSize: '2.5rem',
                      }}
                    >
                      {s.testo || s.titolo}
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: '#555' }}>
                      {s.desc}
                    </p>
                    {s.btnTxt && (
                      <button style={buttonStyle}>{s.btnTxt}</button>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <img
                      src={s.img}
                      style={{ width: '100%', borderRadius: '15px' }}
                    />
                  </div>
                </div>
              </section>
            );

          if (s.type === 'features')
            return (
              <section
                key={s.id}
                style={{
                  background: s.bg,
                  padding: '80px 20px',
                  textAlign: 'center',
                }}
              >
                <h2>{s.titolo}</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '25px',
                    maxWidth: '1100px',
                    margin: '40px auto',
                  }}
                >
                  {s.items.map((f) => (
                    <div
                      key={f.id}
                      style={{
                        background: '#fff',
                        padding: '30px',
                        borderRadius: '15px',
                        textAlign: 'left',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                      }}
                    >
                      <div style={{ fontSize: '40px', marginBottom: '10px' }}>
                        {f.icon}
                      </div>
                      <h3>{f.tit}</h3>
                      <p style={{ color: '#666' }}>{f.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            );

          if (s.type === 'reviews')
            return (
              <section
                key={s.id}
                style={{
                  background: s.bg,
                  padding: '80px 20px',
                  textAlign: 'center',
                }}
              >
                <h2>{s.titolo}</h2>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '20px',
                    flexWrap: 'wrap',
                  }}
                >
                  {s.items.map((r) => (
                    <div
                      key={r.id}
                      style={{
                        background: '#fff',
                        padding: '30px',
                        borderRadius: '20px',
                        width: '300px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                      }}
                    >
                      <p
                        style={{
                          fontStyle: 'italic',
                          color: '#555',
                          marginBottom: '20px',
                        }}
                      >
                        "{r.txt}"
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '15px',
                        }}
                      >
                        <img
                          src={r.img}
                          style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                          }}
                        />
                        <h4 style={{ margin: 0 }}>{r.nome}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );

          if (s.type === 'cta')
            return (
              <section
                key={s.id}
                style={{
                  background: s.bg,
                  padding: '80px 20px',
                  textAlign: 'center',
                  color: '#fff',
                }}
              >
                <h2>{s.titolo}</h2>
                <button
                  style={{
                    ...buttonStyle,
                    background: s.btnBg,
                    color: s.btnColor || '#333',
                  }}
                >
                  {s.btnTxt}
                </button>
              </section>
            );

          if (s.type === 'form')
            return (
              <section
                key={s.id}
                style={{ background: s.bg, padding: '80px 20px' }}
              >
                <div
                  style={{
                    maxWidth: '500px',
                    margin: '0 auto',
                    background: '#fff',
                    padding: '40px',
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  }}
                >
                  <h2 style={{ textAlign: 'center' }}>{s.titolo}</h2>
                  <form
                    action={s.actionUrl}
                    method="POST"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '15px',
                      marginTop: '20px',
                    }}
                  >
                    <input
                      name="name"
                      placeholder="Il tuo Nome"
                      style={{
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '5px',
                      }}
                      required
                    />
                    <input
                      name="email"
                      type="email"
                      placeholder="La tua Email"
                      style={{
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '5px',
                      }}
                      required
                    />
                    <textarea
                      name="message"
                      placeholder="Messaggio"
                      style={{
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '5px',
                        height: '100px',
                      }}
                      required
                    />
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'start',
                        fontSize: '12px',
                        color: '#666',
                        textAlign: 'left',
                      }}
                    >
                      <input type="checkbox" required />
                      <label>
                        Accetto la{' '}
                        <a href={privacyLink} target="_blank">
                          Privacy Policy
                        </a>
                      </label>
                    </div>
                    <button
                      type="submit"
                      style={{ ...buttonStyle, marginTop: 0, width: '100%' }}
                    >
                      {s.btnTxt}
                    </button>
                  </form>
                </div>
              </section>
            );

          if (s.type === 'faq')
            return (
              <section key={s.id} style={{ background: s.bg }}>
                <div style={containerStyle}>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <h2>{s.titolo}</h2>
                    {s.items.map((item) => (
                      <details
                        key={item.id}
                        style={{
                          borderBottom: '1px solid #eee',
                          padding: '15px 0',
                        }}
                      >
                        <summary style={{ cursor: 'pointer' }}>
                          <b>{item.q}</b>
                        </summary>
                        <p>{item.a}</p>
                      </details>
                    ))}
                  </div>
                  <div style={{ flex: 1 }}>
                    <img
                      src={s.img}
                      style={{ width: '100%', borderRadius: '15px' }}
                    />
                  </div>
                </div>
              </section>
            );

          if (s.type === 'iframe')
            return (
              <section
                key={s.id}
                style={{ background: s.bg, padding: '60px 20px' }}
              >
                <h2>{s.titolo}</h2>
                <div
                  style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    height: '450px',
                  }}
                >
                  <iframe
                    src={s.url}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                  ></iframe>
                </div>
              </section>
            );

          return null;
        })}
        <footer
          style={{
            padding: '40px',
            textAlign: 'center',
            fontSize: '12px',
            color: '#999',
            borderTop: '1px solid #eee',
          }}
        >
          © 2024 |{' '}
          <a href={privacyLink} style={{ color: '#999' }}>
            Privacy Policy
          </a>
        </footer>
      </div>
    </div>
  );
}
