import { ApplicationConfig, inject } from '@angular/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client/core';


export const apolloConfig = provideApollo(() => {
  //const httpLink = new HttpLink();
const httpLink = inject(HttpLink);
  return {
    link: httpLink.create({
      uri: 'http://localhost:3000/graphql',
    }),


    cache: new InMemoryCache(),
  };
});




