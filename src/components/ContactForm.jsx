import React, {useState} from 'react';

export default function ContactForm({webhookUrl = ''}) {
  const [state, setState] = useState({name:'', phone:'', style:''});
  const [status, setStatus] = useState('');
  const send = async (e) => {
    e.preventDefault();
    setStatus('Отправка...');
    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method:'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(state)
        });
      } else {
        console.log('lead', state);
      }
      setStatus('Спасибо! Заявка отправлена.');
      setState({name:'', phone:'', style:''});
    } catch (err) {
      setStatus('Ошибка отправки.');
    }
  };
  return (
    <form onSubmit={send} className="space-y-2 bg-white p-4 rounded-lg shadow">
      <input required placeholder="Имя" value={state.name} onChange={e=>setState({...state, name:e.target.value})} className="input input-bordered w-full" data-i18n-placeholder="form.name" />
      <input required placeholder="Телефон" value={state.phone} onChange={e=>setState({...state, phone:e.target.value})} className="input input-bordered w-full" data-i18n-placeholder="form.phone" />
      <input placeholder="Предпочитаемый стиль" value={state.style} onChange={e=>setState({...state, style:e.target.value})} className="input input-bordered w-full" data-i18n-placeholder="form.style" />
      <button type="submit" className="btn btn-primary w-full" data-i18n="form.send">Отправить заявку</button>
      <div className="text-sm text-muted">{status}</div>
    </form>
  );
}
