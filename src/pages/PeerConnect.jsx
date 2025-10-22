import React from 'react';

const PeerConnect = () => {
  return (
    <div className="p-5 text-center font-bold">
      <h1 className="text-5xl font-bold">Peer Connect</h1>
      <div className="flex flex-col items-center gap-5 mt-5">
        
        {/* First Community Card */}
        <div className="bg-[#d8f4d8] rounded-xl p-5 w-[600px] max-w-[90%] flex justify-between items-center shadow-md">
          <div>
            <h2 className="text-[#4CAF50]">The Healthy community</h2>
            <p className="m-0 text-sm text-[#555]">
              A safe and supportive space where students can connect, share experiences, and find peer support.
            </p>
          </div>
          <button className="bg-[#4CAF50] text-white border-none rounded-full px-6 py-2 cursor-pointer text-base font-bold">
            Join
          </button>
        </div>
        
        {/* Second Community Card */}
        <div className="bg-[#d8f4d8] rounded-xl p-5 w-[600px] max-w-[90%] flex justify-between items-center shadow-md">
          <div>
            <h2 className="text-[#4CAF50]">The Healthy community</h2>
            <p className="m-0 text-sm text-[#555]">
              A safe and supportive space where students can connect, share experiences, and find peer support.
            </p>
          </div>
          <button className="bg-[#4CAF50] text-white border-none rounded-full px-6 py-2 cursor-pointer text-base font-bold">
            Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default PeerConnect;