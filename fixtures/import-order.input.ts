import { formatRow } from './format-row';
import { parentHelper } from '../parent-helper';
import { bootstrap } from 'src/main';
import { App } from 'src/app/app';
import { decode } from 'src/app/utilities';
import { Row } from 'src/app/types';
import { queryElement } from 'src/app/testing';
import { debounced } from 'src/app/signals';
import { AuthService } from 'src/app/services/auth';
import { UserService, AccountService } from 'src/app/services';
import { AppRoute } from 'src/app/routing';
import { FIRESTORE } from 'src/app/providers';
import { InitialsPipe } from 'src/app/pipes';
import { FaqPage } from 'src/app/pages/faq/faq-page';
import { UserModel } from 'src/app/models';
import { Header } from 'src/app/layout';
import { isLoggedInGuard } from 'src/app/guards';
import { ThemeEnum } from 'src/app/enums';
import { AutofocusDirective } from 'src/app/directives';
import { api } from 'src/app/decorators';
import { PAGE_SIZE } from 'src/app/constants';
import { FormField } from 'src/app/components/form-field/form-field';
import { Card, Button } from 'src/app/components';
import { enumCodec } from 'src/app/codecs';
import { environment } from 'src/environments/environment';
import { UserDto } from 'shared/dtos';
import { DateTime } from 'luxon';
import * as io from 'io-ts';
import { getAuth } from 'firebase/auth';
import { sort, group } from '@scope/package';
import { ajax } from 'rxjs/ajax';
import { map, filter } from 'rxjs';
import { RouterLink } from '@angular/router';
import { inject, Component } from '@angular/core';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';

@Component({ selector: 'app-example', template: '' })
export class Example {}
