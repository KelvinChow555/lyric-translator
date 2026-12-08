//Done by Qifan Zhou, this component show user profile card
"use client"
import{useState} from "react";
import{useRouter} from "next/navigation";
import styled from "styled-components";
import{ProfileSignUpForm, type ProfileSignUpFormProps} from "@/app/components/profile/ProfileSignUpForm";

//username and bio on the left, edit button on the right
const ProfileBox = styled.section`
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 32px;
`;
const Avatar = styled.img`
    border-radius: 50%;
    object-fit: cover;
`;
const Details = styled.div`
    flex: 1;
    min-width: 0;
`;
const Username = styled.h2`
    margin-bottom: 4px;
`;
const Bio = styled.p`
    color: #5f6f6a;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    margin: 0;
`;
//outlined button so it doesn't compete with the page's main actions
const EditButton = styled.button`
    background: transparent;
    color: #354f52;

    &:hover:not(:disabled) {
        background: #e7ede5;
        border-color: #52796f;
    }
`;
const EditBox = styled.section`
    margin-bottom: 32px;
`;

export function ProfileComponent({ profile }: { profile: ProfileSignUpFormProps & { avatarUrl: string | null } }) {
    const router = useRouter();
    const [editing, setEditing] = useState(false);

    if (editing) {
        return (
            <EditBox>
                <ProfileSignUpForm
                    initialValue={profile}
                    onSaved={() => { setEditing(false);
                        router.refresh(); // reload the page data from the server
                    }}
                />
            </EditBox>
        );
    }
    return (
        <ProfileBox>
            {profile.avatarUrl && <Avatar src={profile.avatarUrl} alt="" width={80} height={80} />}
            <Details>
                <Username>{profile.username}</Username>
                {profile.bios && <Bio>{profile.bios}</Bio>}
            </Details>
            <EditButton onClick={() => setEditing(true)}>Edit</EditButton>
        </ProfileBox>
    );
}
