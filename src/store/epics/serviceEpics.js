import { ofType } from 'redux-observable';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import {
    fetchServiceRequest,
    fetchServiceSuccess,
    fetchServiceFailure,
    fetchServiceDetailRequest,
    fetchServiceDetailSuccess,
    fetchServiceDetailFailure,
} from '../slices/serviceSlice.js';

const apiUrl = import.meta.env.VITE_API_URL;

export const fetchServicesEpic = (action$) =>
    action$.pipe(
        ofType(fetchServiceRequest.type),
        mergeMap(() =>
            ajax.getJSON(apiUrl).pipe(
                map((response) => fetchServiceSuccess(response)),
                catchError((error) =>
                    of(fetchServiceFailure(error.xhr?.response || error.message))
                )
            )
        )
    );

export const fetchServiceDetailEpic = (action$) =>
    action$.pipe(
        ofType(fetchServiceDetailRequest.type),
        mergeMap((action) =>
            ajax.getJSON(`${apiUrl}/${action.payload}`).pipe(
                map((response) => fetchServiceDetailSuccess(response)),
                catchError((error) =>
                    of(fetchServiceDetailFailure(error.xhr?.response || error.message))
                )
            )
        )
    )