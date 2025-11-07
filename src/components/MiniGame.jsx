import React, {useState} from 'react';

export default function MiniGame({onSelect}) {
  const [selection, setSelection] = useState({color:'Белый', material:'МДФ'});
  const colors = ['Белый','Дуб','Графит','Серый'];
  const materials = ['ЛДСП','МДФ','Массив','Акрил'];

  return (
    <div className="p-4 border rounded-lg bg-white">
      <h3 className="text-lg font-medium mb-2" data-i18n="minigame.title">Мини-игра: выберите кухню</h3>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block font-semibold" data-i18n="minigame.color">Цвет</label>
          {colors.map(c => (
            <button key={c} onClick={() => setSelection(s => ({...s,color:c}))} className={"btn btn-ghost m-1 " + (selection.color===c ? 'btn-active' : '')}>{c}</button>
          ))}
        </div>
        <div>
          <label className="block font-semibold" data-i18n="minigame.material">Материал</label>
          {materials.map(m => (
            <button key={m} onClick={() => setSelection(s => ({...s,material:m}))} className={"btn btn-ghost m-1 " + (selection.material===m ? 'btn-active' : '')}>{m}</button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => onSelect(selection)} className="btn btn-primary" data-i18n="minigame.choose">Выбрать</button>
      </div>
    </div>
  );
}
