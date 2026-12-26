import React from 'react'
import { FaGithub } from "react-icons/fa";
import Btn_light from '../buttons/Btn_light';
import AppLink from '../common/AppLink';

let GithubRepo = ({url}) => {
    return (
        <a target='_blank' href={url} className='github-repo text-nowrap'>
            <FaGithub size={20}/>
            <p className='text'>ریپو گیت هاب</p>
        </a>
    )
}

export default function Portfolio_card({ id, title, title_fa, image, repo ,max_length }) {
  return (
    <div className='portfolio-card' style={{ backgroundImage: `url(${image})` ,maxWidth:`${!max_length ? '100%' : '600px'}` }}>
        <div className='github-wrap'>
            {repo ? <GithubRepo url={repo} /> : null}
        </div>

        <AppLink to={`/portfolios/${id}`} className='details'>
            <div className='detail-det'>
                <div className='detail-text'>
                    <p className='font-secondary detail-title'>{title}</p>
                    <p className='detail-title-fa'>{title_fa}</p>
                </div>
            <span className='detail-btn'>
                <Btn_light icon={'fa fa-arrow-left --rotate-45'} />
            </span>
            </div>
        </AppLink>
    </div>
  )
}