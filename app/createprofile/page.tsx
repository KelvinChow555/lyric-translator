//done by Qifan Zhou, page to create user profile
"use client"
import{ProfileSignUpForm} from "@/app/components/profile/ProfileSignUpForm";
import{useRouter} from "next/navigation";
export default function CreateProfilePage() {
    const router = useRouter();
    return(
        <main>
            <h1>Create Your Profile Here</h1>
            <ProfileSignUpForm isNew initialValue={{username:"", bios:""}} onSaved={()=>router.push("/")}/>
        </main>
    );
}