import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import { AngularFireDatabase, AngularFireList, AngularFireObject } from '@angular/fire/compat/database';
import firebase from 'firebase/compat/app';
import 'firebase/compat/database';
import { Stream } from "../models/Stream";
import { AuthService } from '../core/auth.service';


@Injectable()
export class StreamService {
  streams: AngularFireList<any>;
  stream: AngularFireObject<any>;
  
  constructor(public af:AngularFireDatabase, public auth:AuthService, private injector: EnvironmentInjector) {
      this.streams = this.createDatabaseList(
        '/streams',
        ref => ref.orderByChild('user').equalTo(this.auth.getUserUid())
      );
   }

  getStreams():AngularFireList<any[]> {
    return this.streams;
  }

  getStream(key:string) {
    this.stream = runInInjectionContext(
      this.injector,
      () => this.af.object<Stream>('/streams/' + key)
    );
    return this.stream;
  }
  
  deleteStream(key:string) {
    return this.streams.remove(key);
  }

  createNewStream(newStream:Stream) {
    let newStreamRef = this.streams.push(newStream);
    return newStreamRef.key;
  }

  updateStream(updatedStream:Stream, key:string){
    return this.streams.update(key, updatedStream);
  }

   private createDatabaseList(
    path: string,
    query: (ref: firebase.database.Reference) => firebase.database.Query
  ): AngularFireList<any> {
    return runInInjectionContext(
      this.injector,
      () => this.af.list(path, query)
    );
  }
  
}
