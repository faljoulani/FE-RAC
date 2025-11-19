'use client';

import Header from './Header';

export default function HeaderExample() {
  const handleMenu = () => {
    console.log('menu clicked');
  };

  const handleSearch = () => {
    console.log('search clicked');
  };

  return (
    <div>
      <Header onMenuClick={handleMenu} onSearchClick={handleSearch} />

      <div className="h-40" />

      {/* Mobile preview (small width container) */}
      {/* <div className="max-w-[375px] border mt-8">
        <Header onMenuClick={handleMenu} onSearchClick={handleSearch} />
      </div> */}
    </div>
  );
}
