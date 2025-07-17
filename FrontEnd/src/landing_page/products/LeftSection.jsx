import React from 'react';
  
export default function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}){
    return(
    <div className='main'>
        <div className='flex justify-around text-left'>
            <div className='img'>
                <img src={imageURL} alt='img'/>
            </div>
            <div className='text w-70'> 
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
        </div>
    </div>
    )
}