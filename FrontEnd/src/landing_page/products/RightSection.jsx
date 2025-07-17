import React from 'react';
  
export default function RightSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}){
    return(
    <div className='main flex justify-around items-end mt-20 mb-20'>
        <div className='text w-70 pb-20'> 
                <div className='mb-10 mt-10 '>
                      <h1 className='text-4xl text-black/80 mb-4'>{productName}</h1>
                      <p className='tracking-wide text-black text-l '>{productDescription}</p>
                </div>
              
                            <div className='mb-10 text-blue-500'>
                                <a href="">{tryDemo}</a>&nbsp;&nbsp;&nbsp;
                            <a href="">{learnMore}</a>
                            </div>
                          
                <div className='flex justify-center'>
                          
                          <a href={googlePlay} className='mr-5'><img src='media/images/googlePlayBadge.svg'/></a>
                          <a href={appStore}><img src='media/images/appstoreBadge.svg'/></a>
                </div>
          
            </div>
        <div className="right">
            <img src={imageURL} alt=''/>
        </div>
    </div>
    )
}