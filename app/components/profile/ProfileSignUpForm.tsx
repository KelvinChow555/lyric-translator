//Done by Qifan Zhou, form where user use to sign up
"use client"
import{useState} from "react";
export type ProfileSignUpFormProps = {username: string, bios?: string};
export function ProfileSignUpForm({initialValue, isNew=false, onSaved}:{initialValue:ProfileSignUpFormProps; isNew?:boolean; onSaved:()=>void}){
    const[values, setValues]=useState(initialValue);
    const[error,setError]=useState("");
    const[saving, setSaving]=useState(false);
    async function submit(e:React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        setSaving(true);
        setError("");
        const res = await fetch("/api/profile", { method: isNew ? "POST" : "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values),});
        setSaving(false);
        if(res.ok){
            onSaved();
        }else{
            setError((await res.json()).error ?? "Something went wrong"); //show the message the route sent back
        }
    }
    return(
        <form onSubmit={submit}>
            {isNew &&(
                <div>
                    <label>
                        Username
                        <input value={values.username} onChange={(e) => setValues({ ...values, username: e.target.value.toLowerCase() })} />
                    </label>
                </div>
            )}
            <div>
                <label>
                    Bio
                    <textarea maxLength={280} value = {values.bios} onChange={(e) => setValues({ ...values, bios: e.target.value })} />
                </label>
            </div>
            {error && <p>{error}</p>}
            <button disabled = {saving}>{saving?"Saving":isNew?"Create Profile": "Save"}</button>
        </form>
    )
}