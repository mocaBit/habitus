import React from 'react';
import { HabitusLogo } from './habitus-logo';

const HabitusLogoDemo = () => {
  const sizes = [16, 24, 32, 48, 64];
  const variants = ['light', 'dark', 'blue', 'gradient'] as const;

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
          Habitus Logo Component
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Unified logo component with variants and customizable dimensions
        </p>

        {/* Size Examples */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Size Variations</h3>
          <p className="text-gray-600 mb-6">
            The logo scales perfectly with any width and height combination:
          </p>
          
          <div className="flex items-center justify-center space-x-8 mb-6">
            {sizes.map((size) => (
              <div key={size} className="text-center">
                <HabitusLogo width={size} height={size} />
                <p className="text-xs text-gray-500 mt-2">{size}×{size}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <code className="text-sm">
              {`<HabitusLogo width={32} height={32} />
<HabitusLogo width={24} height={24} />
<HabitusLogo width={16} height={16} />`}
            </code>
          </div>
        </div>

        {/* Variant Examples */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Color Variants</h3>
          <p className="text-gray-600 mb-6">
            Four distinct color schemes optimized for different backgrounds:
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Light variant */}
            <div className="bg-gray-50 p-6 rounded-lg text-center border">
              <HabitusLogo variant="light" width={40} height={40} />
              <h4 className="font-medium text-gray-700 mt-3">Light</h4>
              <p className="text-xs text-gray-500 mt-1">Default variant</p>
              <code className="text-xs bg-gray-200 px-2 py-1 rounded mt-2 block">
                variant="light"
              </code>
            </div>

            {/* Dark variant */}
            <div className="bg-gray-800 p-6 rounded-lg text-center border">
              <HabitusLogo variant="dark" width={40} height={40} />
              <h4 className="font-medium text-white mt-3">Dark</h4>
              <p className="text-xs text-gray-300 mt-1">For dark backgrounds</p>
              <code className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded mt-2 block">
                variant="dark"
              </code>
            </div>

            {/* Blue variant */}
            <div className="bg-blue-500 p-6 rounded-lg text-center border">
              <HabitusLogo variant="blue" width={40} height={40} />
              <h4 className="font-medium text-white mt-3">Blue</h4>
              <p className="text-xs text-blue-100 mt-1">For blue backgrounds</p>
              <code className="text-xs bg-blue-600 text-blue-100 px-2 py-1 rounded mt-2 block">
                variant="blue"
              </code>
            </div>

            {/* Gradient variant */}
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-6 rounded-lg text-center border">
              <HabitusLogo variant="gradient" width={40} height={40} />
              <h4 className="font-medium text-white mt-3">Gradient</h4>
              <p className="text-xs text-purple-100 mt-1">For gradient backgrounds</p>
              <code className="text-xs bg-purple-600 text-purple-100 px-2 py-1 rounded mt-2 block">
                variant="gradient"
              </code>
            </div>
          </div>
        </div>

        {/* Custom Dimensions */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Custom Dimensions</h3>
          <p className="text-gray-600 mb-6">
            Mix different width and height values for unique layouts:
          </p>
          
          <div className="flex items-center justify-center space-x-8 mb-6">
            <div className="text-center">
              <HabitusLogo width={80} height={40} />
              <p className="text-xs text-gray-500 mt-2">80×40 (wide)</p>
            </div>
            <div className="text-center">
              <HabitusLogo width={40} height={80} />
              <p className="text-xs text-gray-500 mt-2">40×80 (tall)</p>
            </div>
            <div className="text-center">
              <HabitusLogo width={60} height={60} />
              <p className="text-xs text-gray-500 mt-2">60×60 (square)</p>
            </div>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <code className="text-sm">
              {`<HabitusLogo width={80} height={40} />  {/* Wide */}
<HabitusLogo width={40} height={80} />  {/* Tall */}
<HabitusLogo width={60} height={60} />  {/* Square */}`}
            </code>
          </div>
        </div>

        {/* Real-world Examples */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Real-world Examples</h3>
          
          <div className="space-y-6">
            {/* Navigation example */}
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700 mb-3">Navigation Bar</h4>
              <div className="bg-white border rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <HabitusLogo width={32} height={32} />
                  <span className="text-lg font-semibold text-gray-800">Habitus</span>
                </div>
                <nav className="flex space-x-4">
                  <a href="#" className="text-gray-600 hover:text-gray-800">Units</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800">People</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800">Settings</a>
                </nav>
              </div>
            </div>

            {/* Button example */}
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700 mb-3">Button with Logo</h4>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                <HabitusLogo variant="blue" width={20} height={20} />
                <span>Sign in with Habitus</span>
              </button>
            </div>

            {/* Card example */}
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-700 mb-3">Card Header</h4>
              <div className="bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <HabitusLogo variant="gradient" width={24} height={24} />
                  <h5 className="font-semibold">Residential Management</h5>
                </div>
                <p className="text-purple-100 text-sm">Manage your properties with ease</p>
              </div>
            </div>
          </div>
        </div>

        {/* Usage Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">📋 Usage Instructions</h3>
          <ul className="text-blue-700 space-y-2 text-sm">
            <li>• Import: <code className="bg-blue-100 px-1 rounded">import &#123; HabitusLogo &#125; from './components/ui/habitus-logo'</code></li>
            <li>• Customize size: <code className="bg-blue-100 px-1 rounded">width=&#123;32&#125; height=&#123;32&#125;</code></li>
            <li>• Choose variant: <code className="bg-blue-100 px-1 rounded">variant="light" | "dark" | "blue" | "gradient"</code></li>
            <li>• Add custom styles: <code className="bg-blue-100 px-1 rounded">className="your-tailwind-classes"</code></li>
            <li>• The component uses unique IDs to prevent gradient conflicts</li>
            <li>• All variants are optimized for their intended backgrounds</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HabitusLogoDemo;