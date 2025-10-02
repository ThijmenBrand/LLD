import UserPicture from '../ui/components/userPicture';

export default function SzandraClient() {
    return (
        <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
                <UserPicture />
            </div>
        </div>
    );
}