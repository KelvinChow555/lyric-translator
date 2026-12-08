//Done by Qifan Zhou, form where user use to sign up
"use client"
import{useState} from "react";
import styled from "styled-components";

//labels sit above their boxes, everything left-aligned and full width
const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;

    label {
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-weight: 500;
    }
    textarea {
        min-height: 96px;
        resize: vertical;
    }
`;
const ErrorText = styled.p`
    color: #a4363b;
    margin: 0;
`;
const SubmitButton = styled.button`
    align-self: flex-start;
`;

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
        <Form onSubmit={submit}>
            {isNew &&(
                <label>
                    Username
                    <input value={values.username} onChange={(e) => setValues({ ...values, username: e.target.value.toLowerCase() })} />
                </label>
            )}
            <label>
                Bio
                <textarea maxLength={280} value = {values.bios} onChange={(e) => setValues({ ...values, bios: e.target.value })} />
            </label>
            {error && <ErrorText>{error}</ErrorText>}
            <SubmitButton disabled = {saving}>{saving?"Saving":isNew?"Create Profile": "Save"}</SubmitButton>
        </Form>
    )
}
