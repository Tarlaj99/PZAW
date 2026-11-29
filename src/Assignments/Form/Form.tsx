import { useState } from "react";

interface props {
    imie: string,
    rasa: string,
    klasa: string,
    poziom: number,
    opis: string,
    Postać_publiczna: boolean
}
export default function CharacterForm(){

    const [Errors, setErrors] = useState<any>({});
    const [formData, setFormData] = useState<props>({
        imie: '',
        rasa: 'Człowiek',
        klasa: 'Wojownik',
        poziom: undefined,
        opis: '',
        Postać_publiczna: false
    })
    const [showCard, setShowCard] = useState<boolean>(false);

    function Card({ imie="", rasa="", klasa="", poziom=0, opis="", Postać_publiczna=false} : props){
        return(
            <div className="character_card">
                <h1>{imie}</h1>
                <h3>{klasa}</h3>
                <h3>{rasa}</h3>
                <h2>{poziom}</h2>
                <p>{opis}</p>
                <p style={{color: `${Postać_publiczna ? 'green' : 'red'}`}}>{Postać_publiczna ? 'Publiczna postać' : 'Niepubliczna postać'}</p>

                <button onClick={() => setShowCard(false)}>New Character!</button>
            </div>
        )
    }

    function checkName(e){
        let name: string = e.target.value;
        if(name.length < 3 && name.length > 20){
            setErrors({
                ...Errors, 
                name: 'Imie powinno zawierać od 3 do 20 znaków.'
            })
        }
        
        else {
            const er = { ...Errors };
            delete er.name;
            setErrors(er);
        }
    }

    function checkLevel(e){
        let level: string = e.target.value;
        console.log(`Level: ${typeof level}`)
        if(level.){
            setErrors({
                ...Errors, 
                level: 'Poziom musi być liczbą całkowitą'
            })
        }
        if(true)
            setErrors({
                ...Errors, 
                level: 'Poziom musi się mieścić się w zakresie 1–100.'
        })
        else{
            if(Errors.level){
                const er = { ...Errors };
                delete er.level;
                setErrors(er);
            }
        }
    }

    function checkDescription(e){
        let description: string = e.target.value;
        

        if(description.length > 200){
            setErrors({
                ...Errors,
                opis: 'Opis moze mieć maksymalnie 200 znaków'
            })
        }
        else{
            if(Errors.opis){
                const er = { ...Errors };
                delete er.opis;
                setErrors(er);
            }
        }
    }

    function handleForm(e){
        e.preventDefault();
        
        if(Object.keys(Errors).length === 0){
            const form = e.target.value;

            setFormData({
                imie: form.Imie.value,
                rasa: form.Rasa.value,
                klasa: form.Klasa.value,
                poziom: form.Poziom.value,
                opis: form.Opis.value,
                Postać_publiczna: form.Postac_publiczna.value
            })
            setShowCard(true);
            return;
        }
        window.alert('Wystąpił błąd przy wysłaniu formularza');
    }
    if(showCard === false){
        return(
            <form onSubmit={handleForm} style={{width: '20vw', display: 'flex', flexDirection: 'column'}} className="character_form">
                <label htmlFor="Imie">Imie:</label>
                <input type="text" name="Imie" onChange={checkName}/>
                <p id="Name_error" style={{color: 'red'}}>{Errors.name}</p>

                <label htmlFor="Rasa">Rasa:</label>
                <select name="Rasa">
                    <option value="Człowiek">Człowiek</option>
                    <option value="Elf">Elf</option>
                    <option value="Krasnolud">Krasnolud</option>
                    <option value="Ork">Ork</option>
                </select>

                <label htmlFor="Klasa">Klasa:</label>
                <select name="Klasa">
                    <option value="Wojownik">Wojownik</option>
                    <option value="Mag">Mag</option>
                    <option value="Łucznik">Łucznik</option>
                </select>

                <label htmlFor="Poziom">Poziom</label>
                <input name="Poziom" type="number" onChange={checkLevel} />
                <p id="Level_error" style={{color: 'red'}}>{Errors.level}</p>

                <label htmlFor="Opis">Opis:</label>
                <textarea name="Opis" onChange={checkDescription}></textarea>
                <p id="Description_error" style={{color: 'red'}}>{Errors.opis}</p>

                <label htmlFor="Postac_publiczna">Czy Twoja postać jest publiczna?</label>
                <input name="Postac_publiczna" type="checkbox" />

                <button type="submit">Submit</button>
            </form>
        )
    }
    else if(showCard){
        return(
            <Card imie={formData.imie} rasa={formData.rasa} klasa={formData.klasa} poziom={formData.poziom} opis={formData.opis} Postać_publiczna={formData.Postać_publiczna}/>
        )
    }
}

