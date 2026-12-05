//Done by Qifan Zhou, this component show user profile card
"use client"
import{useState} from "react";
import{useRouter} from "next/navigation";
//import{authClient} from "@"
import{ProfileSignUpForm, type ProfileSignUpFormProps} from "@/components/profile/ProfileSignUpForm";
export function ProfileComponent({ profile }: { profile: ProfileSignUpFormProps & { avatarUrl: string | null } }) {
    const router = useRouter();
    const [editing, setEditing] = useState(false);

    if (editing) {
        return (
            <ProfileSignUpForm
                initialValue={profile}
                onSaved={() => { setEditing(false);
                    router.refresh(); // reload the page data from the server
                }}
            />
        );
    }
    return (
        <div>
            {profile.avatarUrl && <img src={profile.avatarUrl} alt="" width={80} height={80} />}
            <h1>{profile.username}</h1>
            {profile.bios && <p>{profile.bios}</p>}
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={async () => {
                    await authClient.signOut();
                    router.push("/");
                }}
            >
                Sign out
            </button>
        </div>
    );
}
