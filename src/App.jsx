import OdaplaceHeader from './components/header'
import FilterSidebar from './components/sidebar'
import ProductGrid from './components/productCard'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <OdaplaceHeader />
      
      {/* Main Content Area */}
      <div className="flex">
        {/* Sidebar */}
        <FilterSidebar />
        
        {/* Product Grid */}
        <ProductGrid />
      </div>
    </div>
  );
};

export default App;