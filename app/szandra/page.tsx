import ComingUp from '../ui/components/comingUp';
import ShowMessage from '../ui/components/message/showMessage';
import SzandraClient from './SzandraClient';
import SzandraTextInput from './SzandraTextInput';

export default async function HomePage() {
  return (
    <main className="relative p-5 flex flex-col min-h-screen overflow-x-hidden">
      <div className='flex-1 overflow-y-auto'>
        {/* Header section */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[260px] bg-cyan-100 rounded-b-[30px] z-0" />

        <SzandraClient />

        {/* Coming up - Server Component */}
        <ComingUp />

        <ShowMessage />
      </div>

      <SzandraTextInput />
    </main>
  );
}