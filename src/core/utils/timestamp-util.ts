const unix_ts_now = () => {
    return Math.floor(+new Date() / 1000);
  },
  unix_ts_end = () => {
    return Math.floor(+new Date('2200-01-01 00:00:00') / 1000);
  },
  convert_date_unix_ts = (date: Date) => {
    return Math.floor(+new Date(date) / 1000);
  },
  currentDate = () => {
    return <any>new Date().toISOString().slice(0, 19).replace('T', ' ');
  },
  maxDate = () => {
    return <any>new Date('9999-12-30 23:59:59').toISOString().slice(0, 19).replace('T', ' ');
  };

export { convert_date_unix_ts, currentDate, maxDate, unix_ts_end, unix_ts_now };
