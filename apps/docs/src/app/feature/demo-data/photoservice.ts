import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PhotoService {
    getData() {
        return [
            {
                itemImageSrc: '/images/galleria/galleria1.svg',
                thumbnailImageSrc: '/images/galleria/galleria1s.svg',
                alt: 'Description for Image 1',
                title: 'Title 1'
            },
            {
                itemImageSrc: '/images/galleria/galleria2.svg',
                thumbnailImageSrc: '/images/galleria/galleria2s.svg',
                alt: 'Description for Image 2',
                title: 'Title 2'
            },
            {
                itemImageSrc: '/images/galleria/galleria3.svg',
                thumbnailImageSrc: '/images/galleria/galleria3s.svg',
                alt: 'Description for Image 3',
                title: 'Title 3'
            },
            {
                itemImageSrc: '/images/galleria/galleria4.svg',
                thumbnailImageSrc: '/images/galleria/galleria4s.svg',
                alt: 'Description for Image 4',
                title: 'Title 4'
            },
            {
                itemImageSrc: '/images/galleria/galleria5.svg',
                thumbnailImageSrc: '/images/galleria/galleria5s.svg',
                alt: 'Description for Image 5',
                title: 'Title 5'
            },
            {
                itemImageSrc: '/images/galleria/galleria6.svg',
                thumbnailImageSrc: '/images/galleria/galleria6s.svg',
                alt: 'Description for Image 6',
                title: 'Title 6'
            },
            {
                itemImageSrc: '/images/galleria/galleria7.svg',
                thumbnailImageSrc: '/images/galleria/galleria7s.svg',
                alt: 'Description for Image 7',
                title: 'Title 7'
            },
            {
                itemImageSrc: '/images/galleria/galleria8.svg',
                thumbnailImageSrc: '/images/galleria/galleria8s.svg',
                alt: 'Description for Image 8',
                title: 'Title 8'
            },
            {
                itemImageSrc: '/images/galleria/galleria9.svg',
                thumbnailImageSrc: '/images/galleria/galleria9s.svg',
                alt: 'Description for Image 9',
                title: 'Title 9'
            },
            {
                itemImageSrc: '/images/galleria/galleria10.svg',
                thumbnailImageSrc: '/images/galleria/galleria10s.svg',
                alt: 'Description for Image 10',
                title: 'Title 10'
            },
            {
                itemImageSrc: '/images/galleria/galleria11.svg',
                thumbnailImageSrc: '/images/galleria/galleria11s.svg',
                alt: 'Description for Image 11',
                title: 'Title 11'
            },
            {
                itemImageSrc: '/images/galleria/galleria12.svg',
                thumbnailImageSrc: '/images/galleria/galleria12s.svg',
                alt: 'Description for Image 12',
                title: 'Title 12'
            },
            {
                itemImageSrc: '/images/galleria/galleria13.svg',
                thumbnailImageSrc: '/images/galleria/galleria13s.svg',
                alt: 'Description for Image 13',
                title: 'Title 13'
            },
            {
                itemImageSrc: '/images/galleria/galleria14.svg',
                thumbnailImageSrc: '/images/galleria/galleria14s.svg',
                alt: 'Description for Image 14',
                title: 'Title 14'
            },
            {
                itemImageSrc: '/images/galleria/galleria15.svg',
                thumbnailImageSrc: '/images/galleria/galleria15s.svg',
                alt: 'Description for Image 15',
                title: 'Title 15'
            }
        ];
    }

    getImages() {
        return Promise.resolve(this.getData());
    }
}
