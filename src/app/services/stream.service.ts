import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import { AngularFireDatabase, AngularFireObject } from '@angular/fire/compat/database';
import { Stream } from "../models/Stream";
import { AuthService } from '../core/auth.service';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';


@Injectable()
export class StreamService {
  streams: Observable<Stream[]>;
  stream: AngularFireObject<any>;
  
  constructor(public af:AngularFireDatabase, public auth:AuthService, private injector: EnvironmentInjector) {
      this.streams = this.auth.uid.pipe(
        switchMap(uid => {
          if (!uid) {
            return of([]);
          }

          return runInInjectionContext(
            this.injector,
            () => this.af.list<Stream>('/streams', ref =>
              ref.orderByChild('user').equalTo(uid)
            ).snapshotChanges()
          ).pipe(
            map(changes => changes.map(change => ({
              key: change.payload.key,
              ...change.payload.val()
            })))
          );
        })
      );
   }

  getStreams():Observable<Stream[]> {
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
    return runInInjectionContext(
      this.injector,
      () => this.af.object('/streams/' + key).remove()
    );
  }

  createNewStream(newStream:Stream) {
    const uid = this.auth.getUserUid();
    if (!uid) {
      return null;
    }

    newStream.user = uid;
    const newStreamRef = runInInjectionContext(
      this.injector,
      () => this.af.list<Stream>('/streams').push(newStream)
    );
    return newStreamRef.key;
  }

  updateStream(updatedStream:Stream, key:string){
    return runInInjectionContext(
      this.injector,
      () => this.af.object('/streams/' + key).update(updatedStream)
    );
  }

}
