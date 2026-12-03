import { useEffect, useState } from 'react'
import { DateTime } from "luxon";
import { createLuxonAdapter } from "@gracefullight/saju/adapters/luxon";
import { getSaju } from "@gracefullight/saju";
import { processNaming } from './naming';

import './App.css'

function App() {
  const [name, setName] = useState([]);
  const [hanjaNameCount, setHanjaNameCount] = useState(0);
  const [birthDate, setBirthDate] = useState('1989-11-20');
  const [birthTime, setBirthTime] = useState('01:00');
  const [hangul, setHangul] = useState('');
  const [hanja, setHanja] = useState('');
  const [sex, setSex] = useState('male');


  useEffect(() => {
    (async () => {
    })();
  }, []);

  const getOwnNaming = async (lastName, birthDate, gender, len = 2) => {
    const adapter = await createLuxonAdapter();

    const {
      yongShen: {
        primary, secondary
      }
    } = getSaju(birthDate, {
      adapter,
      gender
    });
    return processNaming(lastName, [primary.hanja, secondary.hanja], gender, len);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const [year, month, day] = birthDate.split('-');
    const [hour, minute] = birthTime.split(':');

    const birthDateTime = DateTime.fromObject(
      { year, month, day, hour, minute },
      { zone: "Asia/Seoul" }
    );

    console.time('NamingTimer');
    const finalResult = await getOwnNaming({ hanja, hangul }, birthDateTime, sex);
    setHanjaNameCount(finalResult.length);
    console.timeEnd('NamingTimer');
    let nameList = [];
    let tempObj = {};
    for (let i = 0; i < finalResult.length; i++) {
      if (tempObj.hangul === finalResult[i].hangul) {
        tempObj.children = tempObj.children.concat(finalResult[i]);
      } else {
        nameList = nameList.concat(tempObj);
        tempObj = {};
        tempObj.hangul = finalResult[i].hangul;
        tempObj.children = [finalResult[i]];
      }
    }
    nameList = nameList.concat(tempObj);
    nameList.splice(0, 1);
    nameList.sort((a, b) => {
      return a.hangul < b.hangul ? -1 : a.hangul > b.hangul ? 1 : 0;
    });
    setName(nameList);
    console.log(nameList)

    /* const goodnameemm = new Set();
    for (let i = 0; i < finalResult.length; i++) {
      goodnameemm.add(finalResult[i].hangul);
    }
    console.log([...goodnameemm]); */
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='birthDate'>탄생일자</label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='birthTime'>탄생시각</label>
          <input
            id="birthTime"
            name="birthTime"
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='hangul'>성씨(한자)</label>
          <input
            id="hanja"
            name="hanja"
            type="text"
            value={hanja}
            onChange={(e) => setHanja(e.target.value)}
          />
          <label htmlFor='hangul'>성씨(한글)</label>
          <input
            id="hangul"
            name="hangul"
            type="text"
            value={hangul}
            onChange={(e) => setHangul(e.target.value)}
            />
        </div>
        <div>
          <input
            type="radio"
            id="male"
            name="sex"
            value={"male"}
            checked={sex === 'male'}
            onChange={(e) => setSex(e.target.value)}
          />
          <label htmlFor="male">남자</label>
          <input
            type="radio"
            id="female"
            name="sex"
            value={"female"}
            checked={sex === 'female'}
            onChange={(e) => setSex(e.target.value)}
          />
          <label htmlFor="female">여자</label>
        </div>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
      {hanjaNameCount > 0 && <h3>이 사주에 맞는 한글 이름은 {name.length} 개이고, 한자 이름은 {hanjaNameCount} 개입니다.</h3>}
      <div>
        {name.map((item, index) => (
          <details key={`hangul-${index}`}>
            <summary>{item.hangul}</summary>
            <ul>
              {item.children.map((child, i) => (
                <li key={`hanja-${i}`}>
                  {child.hanja} ({child.strokes.join('-')})
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  )
}

export default App
