import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { filter, map } from 'rxjs';
import { ajax } from 'rxjs/ajax';

import { group, sort } from '@scope/package';
import { getAuth } from 'firebase/auth';
import * as io from 'io-ts';
import { DateTime } from 'luxon';

import { UserDto } from 'shared/dtos';

import { environment } from 'src/environments/environment';

import { enumCodec } from 'src/app/codecs';

import { Button, Card } from 'src/app/components';
import { FormField } from 'src/app/components/form-field/form-field';

import { PAGE_SIZE } from 'src/app/constants';

import { api } from 'src/app/decorators';

import { AutofocusDirective } from 'src/app/directives';

import { ThemeEnum } from 'src/app/enums';

import { isLoggedInGuard } from 'src/app/guards';

import { Header } from 'src/app/layout';

import { UserModel } from 'src/app/models';

import { FaqPage } from 'src/app/pages/faq/faq-page';

import { InitialsPipe } from 'src/app/pipes';

import { FIRESTORE } from 'src/app/providers';

import { AppRoute } from 'src/app/routing';

import { AccountService, UserService } from 'src/app/services';
import { AuthService } from 'src/app/services/auth';

import { debounced } from 'src/app/signals';

import { queryElement } from 'src/app/testing';

import { Row } from 'src/app/types';

import { decode } from 'src/app/utilities';

import { App } from 'src/app/app';
import { bootstrap } from 'src/main';

import { parentHelper } from '../parent-helper';
import { formatRow } from './format-row';

@Component({ selector: 'app-example', template: '' })
export class Example {}
