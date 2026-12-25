import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TimersTime = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/mocking/timersTime';

  return (
    <>
      <PageLayout>
        <PageTitle title="Timers & Time" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TimersTime;
