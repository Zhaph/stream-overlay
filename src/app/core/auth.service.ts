import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import { Router } from '@angular/router';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFireDatabase, AngularFireObject } from '@angular/fire/compat/database';
import { Observable, of } from 'rxjs';
import { map, shareReplay, switchMap } from 'rxjs/operators'


interface User {
  uid: string;
  email: string | null;
  photoURL?: string;
  displayName?: string;
}

@Injectable()
export class AuthService {
  user: Observable<User | null>;
  uid: Observable<string | null>;
  loggedin: boolean;
  loaded: boolean = false;
  private currentUserUid: string | null = null;

  constructor(private afAuth: AngularFireAuth,
              public af:AngularFireDatabase,
              private router: Router,
              private injector: EnvironmentInjector) {
      //// Get auth data, then get firebase user object || null

      this.uid = this.afAuth.authState.pipe(
        map(user => user ? user.uid : null),
        shareReplay({ bufferSize: 1, refCount: true })
      );

      this.user = this.afAuth.authState.pipe(
      switchMap(user => {
        if (user) {
          this.loaded = true;
          return this.createDatabaseObject<User>('/users/' + user.uid).valueChanges();
        } else {
          this.loaded = true;
          return of(null)        
        }
      }));

      this.afAuth.authState.subscribe(res => {
        if (res && res.uid) {
          this.currentUserUid = res.uid;
          this.loggedin = true;
          //console.log(this.loaded);
          
        } else {
          this.currentUserUid = null;
          this.loggedin = false;
          //console.log(this.loaded);
        }
      });

  }

  getUserUid(){
    return this.currentUserUid;
  }
  

  googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider()
    return this.oAuthLogin(provider);
  }

  microsoftLogin() {
    const provider = new firebase.auth.OAuthProvider('microsoft.com');
    return this.oAuthLogin(provider);
  }

  facebookLogin() {
    const provider = new firebase.auth.FacebookAuthProvider()
    return this.oAuthLogin(provider);
  }


  private oAuthLogin(provider) {
    return this.afAuth.signInWithPopup(provider)
      .then((credential) => {
        if (!credential.user) {
          throw new Error('Google sign-in completed without a Firebase user.');
        }

        return this.updateUserData(credential.user);
      })
  }

  private updateUserData(user) {
    // Sets user data to firestore on login

    const userRef = this.createDatabaseObject<User>('/users/' + user.uid);

    const data: User = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }
    return userRef.set(data);
  }

  private createDatabaseObject<T>(path: string): AngularFireObject<T> {
    return runInInjectionContext(
      this.injector,
      () => this.af.object<T>(path)
    );
  }

  signOut() {
    this.afAuth.signOut().then(() => {
        window.location.replace('/');
    });
  }
}