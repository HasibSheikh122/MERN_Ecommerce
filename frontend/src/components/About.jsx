import React from 'react';
import Header from './Header';
import Footer from './Footer';

const About = () => {
    return (
        <div>
            <Header/>
                <div className='flex justify-center py-3 px-3 m-4  text-center bg-purple-500'>
                    <h1 className='text-[30px] font-bold text-white'> Rule of BEst BD Bazar</h1>
                   
                </div>
                <div>
                <table className="min-w-full bg-white border border-gray-300 m-4">
        <thead>
          <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Banner Size</th>
            <th className="py-3 px-6 text-left">Column 2</th>
          </tr>
        </thead>
        <tbody className="text-gray-700 text-sm">
          <tr className="border-b border-gray-200 hover:bg-gray-100">
            <td className="py-3 px-6">Width : 1976 px</td>
            <td className="py-3 px-6"></td>
          </tr>
          <tr className="border-b border-gray-200 hover:bg-gray-100">
            <td className="py-3 px-6">Height : 688 px</td>
            <td className="py-3 px-6">Row 2, Column 2</td>
          </tr>
        </tbody>
      </table>

                </div>

            <Footer/>
        </div>
    );
};

export default About;